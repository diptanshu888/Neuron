import "dotenv/config";
import { Worker } from "bullmq";
import { redis } from "../config/redis.js";
import { PDFParse } from "pdf-parse";
import { prisma } from "../lib/prisma.js";
import { supabase } from "../config/supabase.js";
import { cloudinary } from "../config/cloudinary.js";
import connectCloudinary from '../config/cloudinary.js';
import { sendEmail } from "../utils/sendEmail.js";
import { pdfSuccessEmail, pdfFailureEmail } from "../utils/emailTemplates.js";

connectCloudinary();

const uploadThumbnail = async (buffer, noteId) => {
    return new Promise((resolve, reject) => {

        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder: "notes-thumbnails",
                public_id: noteId,//id with which the image will be saved in cloudinary
                overwrite: true,//this way the previous image will be overwritten and hence memory will be saved
                resource_type: "image",
            },
            (error, result) => {
                if (error) return reject(error);
                resolve(result);
            }
        );

        uploadStream.end(buffer);
    });
};

export const pdfWorker = new Worker(
    "pdf-processing",
    async (job) => {
        const { noteId } = job.data;

        //Fetching notes from PgSQL
        const note = await prisma.note.findUnique({
            where: { id: noteId },
        });

        if (!note) {
            throw new Error(`Note not found: ${noteId}`);
        }

        await prisma.note.update({
            where: {
                id: noteId,
            },
            data: {
                processingStatus: "PROCESSING",
            }
        })

        //Downloading PDF
        const { data, error } = await supabase.storage
            .from("notes")
            .download(note.fileUrl);

        if (error) {
            throw error;
        }

        //Converting Blob into Node.js buffer for parsing using PDFParser
        const pdfBuffer = Buffer.from(await data.arrayBuffer());

        console.log("PDF downloaded successfully:", noteId);
        console.log("PDF size:", pdfBuffer.length, "bytes");


        const parser = new PDFParse({
            data: pdfBuffer,
        });

        try {
            const info = await parser.getInfo({
                parsePageInfo: true,
            });

            const pageCount = info.total;

            //Taking screenshot of 1st page
            const screenshot = await parser.getScreenshot({
                first: 1,
                desiredWidth: 400,
            });

            const thumbnailBuffer = Buffer.from(
                screenshot.pages[0].data //the image is stored in Node.js Buffer (a raw sequence of binary data)
                //This buffer is located at result.pages[0].data
            );

            const thumbnailUpload = await uploadThumbnail(thumbnailBuffer, noteId);

            const thumbnailUrl = thumbnailUpload.secure_url;
            const thumbnailId = thumbnailUpload.public_id;

            const note = await prisma.note.update({
                where: {
                    id: noteId,
                },
                data: {
                    pageCount,
                    thumbnailUrl,
                    thumbnailId,
                    processingStatus: "COMPLETED",
                },
                include: {
                    author: {
                        select: {
                            email: true
                        }
                    }
                },
            });

            try {
                await sendEmail({
                    to: note.author.email,
                    subject: "Your Neuron note is ready for admin approval",
                    html: pdfSuccessEmail(note.title),
                });

                console.log("PDF success email sent:", noteId);
            } catch (error) {
                console.error("Failed to send PDF success email:", error);
            }

            console.log("Note processing completed:", noteId);

            console.log("Thumbnail uploaded:", thumbnailUrl);

            console.log("Page count:", pageCount);
            console.log("Thumbnail generated successfully");

        } finally {
            await parser.destroy();
        }


    },
    {
        connection: redis,
        concurrency: 1,
        maxStalledCount: 1,
        stalledInterval: 30000,
    }
);

pdfWorker.on("ready", () => console.log("PDF worker ready"));
pdfWorker.on("active", (job) => console.log("Processing job:", job.id));
pdfWorker.on("failed", async (job, err) => {
    console.log(`Job ${job.id} failed:`, err.message);

    if (job.attemptsMade >= job.opts.attempts) {
        const updatedNote = await prisma.note.update({
            where: {
                id: job.data.noteId,
            },
            data: {
                processingStatus: "FAILED",
            },
            include: {
                author: {
                    select: {
                        email: true
                    }
                }
            },
        });

        const { error } = await supabase.storage
            .from("notes")
            .remove([updatedNote.fileUrl]);

        if (error) {
            console.error("Failed to delete corrupted PDF:", error);
        }

        try {
            await sendEmail({
                to: updatedNote.author.email,
                subject: "PDF processing failed - Neuron",
                html: pdfFailureEmail(updatedNote.title),
            });

            console.log("PDF failure email sent:", job.data.noteId);
        } catch (error) {
            console.error("Failed to send PDF failure email:", error);
        }

        console.log("PDF processing permanently failed:", job.data.noteId);
    }
});
pdfWorker.on("error", (error) => console.error("Worker error:", error));

// const shutdown = async (signal) => {
//     console.log(`${signal} received. Shutting down PDF worker...`);

//     try {
//         await pdfWorker.close();
//         console.log("BullMQ worker closed");

//         await redis.quit();
//         console.log("Redis connection closed");

//         await prisma.$disconnect();
//         console.log("Prisma disconnected");

//         process.exit(0);
//     } catch (error) {
//         console.error("Error during shutdown:", error);
//         process.exit(1);
//     }
// };

// process.on("SIGINT", () => shutdown("SIGINT"));
// process.on("SIGTERM", () => shutdown("SIGTERM"));
