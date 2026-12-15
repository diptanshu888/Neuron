import cron from "node-cron";
import { prisma } from '../lib/prisma.js'

import { supabase } from "../config/supabase.js";
import { cloudinary } from "../config/cloudinary.js";

export const startRejectedNotesCleanup = () => {

    console.log("Rejected Notes Cleanup Cron Started");

    const task = cron.schedule(
        "0 0 * * *",
        async () => {

            console.log("Checking rejected notes...");

            try {

                const sevenDaysAgo = new Date(
                    Date.now() - 7 * 24 * 60 * 60 * 1000
                );

                const notes = await prisma.note.findMany({
                    where: {
                        OR: [
                            {
                                status: "REJECTED",
                                rejectedAt: {
                                    lte: sevenDaysAgo,
                                },
                            },
                            {
                                processingStatus: "FAILED",
                                updatedAt: {
                                    lte: sevenDaysAgo,
                                },
                            },
                        ],
                    },
                });

                console.log(`${notes.length} rejected notes found.`);

                for (const note of notes) {

                    try {

                        if (note.fileUrl) {

                            const { error } = await supabase.storage
                                .from("notes")
                                .remove([note.fileUrl]);

                            if (error) {
                                console.log(
                                    `Failed deleting PDF of note ${note.id}`,
                                    error
                                );
                            }

                        }

                        if (note.thumbnailId) {

                            await cloudinary.uploader.destroy(
                                note.thumbnailId
                            );

                        }

                        await prisma.note.delete({
                            where: {
                                id: note.id,
                            },
                        });

                        console.log(
                            `Deleted rejected note ${note.id}`
                        );

                    }
                    catch (err) {

                        console.log(
                            `Error deleting note ${note.id}`,
                            err
                        );

                    }

                }

            }
            catch (err) {

                console.log("Rejected Notes Cleanup Cron Failed", err);

            }

        },
        {
            timezone: "Asia/Kolkata",
        }
    );

    return task;

};