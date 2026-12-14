import { prisma } from "../lib/prisma.js";
import { supabase } from "../config/supabase.js";
import { TError } from '../ErrorClass/TError.js'
//for parsing the pdfs
import { readFile } from 'node:fs/promises';
import { PDFParse } from 'pdf-parse';

//to convert raw bytes in the buffer to a stream
import { Readable } from "stream";

import { cloudinary } from "../config/cloudinary.js";

//ai integration
import { GoogleGenAI } from "@google/genai";
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

import { pdfQueue } from "../queues/pdfQueue.js";


//API for adding notes
// export const addNotes=async (req,res)=>{
//       console.log("Controller reached");
//     try{
//         if(!req.file)return res.status(401).json({message: "No file found"});
//         const { title, description, price, authorId } = req.body;
//         const newNote=await prisma.note.create({
//             data:{
//                 title,
//                 description,
//                 price,
//                 authorId,
//                 fileUrl:req.file.path,
//             },
//         })

//         res.status(201).json(newNote);

//     }
//     catch(err){
//     console.error(err);
//     return res.status(500).json({
//         message: err.message,
//         error: err
//     });
//     }
// }




const uploadThumbnail = async (buffer) => {
    return new Promise((resolve, reject) => {

        const uploadStream = cloudinary.uploader.upload_stream(
            { folder: "notes-thumbnails" },
            (error, result) => {
                if (error) return reject(error);
                resolve(result);
            }
        );

        uploadStream.end(buffer);
    });
};



////////////////////////////////////////////

// export const addNotes = async (req, res) => {

//     const userId = req.user.id;
//     const bankDetails = await prisma.bankDetails.findUnique({
//         where: {
//             userId,
//         }
//     });

//     if (!bankDetails) throw new TError(400, "Please complete bank details before selling notes");

//     console.log("Controller reached");

//     if (!req.file) {
//         throw new TError(400, "File not found");
//     }


//     // const { title, description, price } = req.body;

//     const {
//         title,
//         description,
//         price,
//         contentType,
//         educationLevel,
//         university,
//         degree,
//         semester,
//         board,
//         schoolClass,
//         creativeType,
//         skill
//     } = req.body;

//     const topics = JSON.parse(req.body.topics);

//     if (!contentType) {
//         throw new TError(400, "Content type is required");
//     }

//     if (contentType === "ACADEMIC") {

//         if (!educationLevel) {
//             throw new TError(400, "Education level is required");
//         }

//         if (educationLevel === "UNIVERSITY") {

//             const semesterNumber = Number(semester);

//             if (
//                 !university ||
//                 !degree ||
//                 !semester ||
//                 !Number.isInteger(semesterNumber) ||
//                 semesterNumber < 1 ||
//                 semesterNumber > 8
//             ) {
//                 throw new TError(
//                     400,
//                     "Valid university, degree and semester are required"
//                 );
//             }

//         } else if (educationLevel === "SCHOOL") {

//             const schoolClassNumber = Number(schoolClass);

//             if (
//                 !board ||
//                 !schoolClass ||
//                 !Number.isInteger(schoolClassNumber) ||
//                 schoolClassNumber < 1 ||
//                 schoolClassNumber > 12
//             ) {
//                 throw new TError(
//                     400,
//                     "Valid board and school class are required"
//                 );
//             }

//         } else {
//             throw new TError(400, "Invalid education level");
//         }

//     } else if (contentType === "CREATIVE") {

//         if (!creativeType) {
//             throw new TError(400, "Creative type is required");
//         }

//     } else if (contentType === "SKILL") {

//         if (!skill) {
//             throw new TError(400, "Skill type is required");
//         }

//     } else {

//         throw new TError(400, "Invalid content type");
//     }



//     const fileName = `${Date.now()}-${req.file.originalname}`;//for geenrating a unique file name

//     const parser = new PDFParse({
//         data: req.file.buffer,
//     });

//     const info = await parser.getInfo({ parsePageInfo: true });
//     // const result=await parser.getText();

//     const screenshot = await parser.getScreenshot({//the image is stored in Node.js Buffer (a raw sequence of binary data)
//         //This buffer is located at result.pages[0].data
//         first: 1,
//         desiredWidth: 400,
//     });

//     await parser.destroy();

//     const thumbnailBuffer = Buffer.from(screenshot.pages[0].data);

//     console.log("BUFFER SIZE:", thumbnailBuffer.length);
//     console.log("FIRST BYTES:", thumbnailBuffer.slice(0, 10));

//     const thumbnailUpload = await uploadThumbnail(thumbnailBuffer);
//     const thumbnailUrl = thumbnailUpload.secure_url;//stores the url
//     const thumbnailId = thumbnailUpload.public_id;

//     // const text=result.text;
//     const pageCount = info.total;






//     const { data, error } = await supabase.storage //uploading the file to supabase
//         .from("notes")
//         .upload(
//             fileName,
//             req.file.buffer,
//             {
//                 contentType: req.file.mimetype
//             }
//         );


//     if (error) {
//         console.log(error);

//         throw new TError(501, "Supabase upload failed");
//     }


//     console.log(data);


//     // 3. Save note metadata in Prisma
//     // const newNote = await prisma.note.create({

//     //     data: {
//     //         title,
//     //         description,
//     //         price,
//     //         pageCount,
//     //         topics,
//     //         authorId: req.user.id,
//     //         thumbnailUrl,
//     //         thumbnailId,
//     //         fileUrl: data.path
//     //     }

//     // });

//     let noteData = {
//         contentType,
//         educationLevel: null,
//         university: null,
//         degree: null,
//         semester: null,
//         board: null,
//         schoolClass: null,
//         creativeType: null,
//         skill: null
//     };

//     if (contentType === "ACADEMIC") {
//         noteData.educationLevel = educationLevel;

//         if (educationLevel === "UNIVERSITY") {
//             noteData.university = university;
//             noteData.degree = degree;
//             noteData.semester = Number(semester);
//         }

//         if (educationLevel === "SCHOOL") {
//             noteData.board = board;
//             noteData.schoolClass = Number(schoolClass);
//         }
//     }

//     if (contentType === "CREATIVE") {
//         noteData.creativeType = creativeType;
//     }

//     if (contentType === "SKILL") {
//         noteData.skill = skill;
//     }

//     const newNote = await prisma.note.create({
//         data: {
//             title,
//             description,
//             price,
//             pageCount,
//             topics,
//             authorId: req.user.id,

//             thumbnailUrl,
//             thumbnailId,
//             fileUrl: data.path,

//             ...noteData
//         }
//     });

//     // 4. Send response once
//     res.status(201).json({ success: true, newNote });


// };


//get all the notes

// export const getNotes=async (req,res)=>{
//     const notes=await prisma.note.findMany();
//     res.status(200).json(notes);
// }


/////////////////////////////////////////////////




//upload notes 


export const addNotes = async (req, res) => {

    const userId = req.user.id;

    const bankDetails = await prisma.bankDetails.findUnique({
        where: { userId }
    });

    if (!bankDetails) {
        throw new TError(400, "Please complete bank details before selling notes");
    }

    if (!req.file) {
        throw new TError(400, "File not found");
    }

    const {
        title,
        description,
        price,
        contentType,
        educationLevel,
        university,
        degree,
        semester,
        board,
        schoolClass,
        creativeType,
        skill
    } = req.body;

    const topics = JSON.parse(req.body.topics);

    // 1. Validate metadata

    if (!contentType) {
        throw new TError(400, "Content type is required");
    }

    if (contentType === "ACADEMIC") {

        if (!educationLevel) {
            throw new TError(400, "Education level is required");
        }

        if (educationLevel === "UNIVERSITY") {

            const semesterNumber = Number(semester);

            if (
                !university ||
                !degree ||
                !semester ||
                !Number.isInteger(semesterNumber) ||
                semesterNumber < 1 ||
                semesterNumber > 8
            ) {
                throw new TError(400, "Valid university, degree and semester are required");
            }

        } else if (educationLevel === "SCHOOL") {

            const schoolClassNumber = Number(schoolClass);

            if (
                !board ||
                !schoolClass ||
                !Number.isInteger(schoolClassNumber) ||
                schoolClassNumber < 1 ||
                schoolClassNumber > 12
            ) {
                throw new TError(400, "Valid board and school class are required");
            }

        } else {
            throw new TError(400, "Invalid education level");
        }

    } else if (contentType === "CREATIVE") {

        if (!creativeType) {
            throw new TError(400, "Creative type is required");
        }

    } else if (contentType === "SKILL") {

        if (!skill) {
            throw new TError(400, "Skill type is required");
        }

    } else {
        throw new TError(400, "Invalid content type");
    }

    // 2. Prepare conditional metadata

    const noteData = {
        contentType,
        educationLevel: null,
        university: null,
        degree: null,
        semester: null,
        board: null,
        schoolClass: null,
        creativeType: null,
        skill: null
    };

    if (contentType === "ACADEMIC") {

        noteData.educationLevel = educationLevel;

        if (educationLevel === "UNIVERSITY") {
            noteData.university = university;
            noteData.degree = degree;
            noteData.semester = Number(semester);
        }

        if (educationLevel === "SCHOOL") {
            noteData.board = board;
            noteData.schoolClass = Number(schoolClass);
        }
    }

    if (contentType === "CREATIVE") {
        noteData.creativeType = creativeType;
    }

    if (contentType === "SKILL") {
        noteData.skill = skill;
    }

    // 3. Upload PDF to Supabase

    const fileName = `${Date.now()}-${req.file.originalname}`;

    const { data, error } = await supabase.storage
        .from("notes")
        .upload(fileName, req.file.buffer, {
            contentType: req.file.mimetype
        });

    if (error) {
        console.log(error);
        throw new TError(501, "Supabase upload failed");
    }

    // 4. Create Note in PostgreSQL

    let newNote;

    try {

        newNote = await prisma.note.create({
            data: {
                title,
                description,
                price,
                topics,
                authorId: userId,
                fileUrl: data.path,
                ...noteData
            }
        });

        // 5. Add PDF processing job to BullMQ

        await pdfQueue.add("process-pdf", {
            noteId: newNote.id
        }, {
            jobId: `pdf-${newNote.id}`
        });

    } catch (err) {

        // Compensate if database creation or queue insertion fails

        if (newNote) {
            await prisma.note.delete({
                where: { id: newNote.id }
            });
        }

        const { error: deleteError } = await supabase.storage
            .from("notes")
            .remove([data.path]);

        if (deleteError) {
            console.error("Supabase cleanup failed:", deleteError);
        }

        throw err;
    }

    // 6. Respond to client

    res.status(201).json({
        success: true,
        newNote
    });

};








//get current users notes

export const getAuthorNotes = async (req, res) => {
    const { status } = req.query;

    const allowedStatus = ["PENDING", "APPROVED", "REJECTED"];

    if (status && !allowedStatus.includes(status)) {
        throw new TError(400, "Invalid status");
    }

    let where = {
        authorId: req.user.id,
    };

    if (status) {
        where.status = status;
    }

    const notes = await prisma.note.findMany({
        where: where,
        select: {
            title: true,
            price: true,
            pageCount: true,
            description: true,
            thumbnailId: true,
            id: true,
            thumbnailUrl: true,
            topics: true,
            fileUrl: true,
            status: true,
            reason: true,
            author: {
                select: {
                    name: true,
                    id: true,
                    email: true,
                }
            }
        },
        orderBy: {
            createdAt: "desc",
        },
    });

    // console.log(notes);

    res.status(200).json({
        success: true,
        notes,
    });
};

//details of a single note

export const getSelectedNote = async (req, res) => {
    const noteId = req.params.id;

    const userId = req.user.id;



    const note = await prisma.note.findUnique({
        where: {
            id: noteId,
        },
        include: {
            _count: {
                select: { purchasedBy: true }
            },
            author: {
                select: {
                    name: true,
                    about: true,
                    id: true,
                }
            }
        }
    })

    if (!note) throw new TError("No such page exists")

    const isAuthor = note.author.id === userId;
    const isAdmin = req.user.role === 'ADMIN'

    if ((note.status == "PENDING" || note.status == "REJECTED") && !isAuthor && !isAdmin)
        throw new TError(403, "You cannot view details of this note");
    console.log(note)

    res.status(200).json({ success: true, note });
}


//update the notes
export const updateNote = async (req, res) => {
    const noteId = req.params.id;

    // 1. Fetch existing note
    const note = await prisma.note.findUnique({
        where: { id: noteId },
    });

    if (!note) {
        throw new TError(404, "Note not found");
    }

    // 2. Ownership check
    if (note.authorId !== req.user.id) {
        throw new TError(403, "Unauthorized action");
    }

    const {
        title,
        description,
        price,
        contentType,
        educationLevel,
        university,
        degree,
        semester,
        board,
        schoolClass,
        creativeType,
        skill
    } = req.body;
    const topics = JSON.parse(req.body.topics);

    if (!contentType) {
        throw new TError(400, "Content type is required");
    }

    if (contentType === "ACADEMIC") {

        if (!educationLevel) {
            throw new TError(400, "Education level is required");
        }

        if (educationLevel === "UNIVERSITY") {

            const semesterNumber = Number(semester);

            if (
                !university ||
                !degree ||
                !semester ||
                !Number.isInteger(semesterNumber) ||
                semesterNumber < 1 ||
                semesterNumber > 8
            ) {
                throw new TError(
                    400,
                    "Valid university, degree and semester are required"
                );
            }

        } else if (educationLevel === "SCHOOL") {

            const schoolClassNumber = Number(schoolClass);

            if (
                !board ||
                !schoolClass ||
                !Number.isInteger(schoolClassNumber) ||
                schoolClassNumber < 1 ||
                schoolClassNumber > 12
            ) {
                throw new TError(
                    400,
                    "Valid board and school class are required"
                );
            }

        } else {
            throw new TError(400, "Invalid education level");
        }

    } else if (contentType === "CREATIVE") {

        if (!creativeType) {
            throw new TError(400, "Creative type is required");
        }

    } else if (contentType === "SKILL") {

        if (!skill) {
            throw new TError(400, "Skill type is required");
        }

    } else {

        throw new TError(400, "Invalid content type");
    }

    // keep existing values
    let fileUrl = note.fileUrl;
    // let pageCount = note.pageCount;
    // // let text = note.text;
    // let thumbnailUrl = note.thumbnailUrl;
    // let thumbnailId = note.thumbnailId;

    let oldFilePath = note.fileUrl;
    let newFilePath = null;
    let isNewPdfUploaded = Boolean(req.file);

    // 3. If new PDF uploaded
    if (req.file) {
        const fileName = `${Date.now()}-${req.file.originalname}`;

        // upload PDF to Supabase
        const { data, error } = await supabase.storage
            .from("notes")
            .upload(fileName, req.file.buffer, {
                contentType: req.file.mimetype,
            });

        if (error) {
            throw new TError(500, "Supabase upload failed");
        }

        fileUrl = data.path;
        newFilePath = data.path;

        // parse PDF
        // const parser = new PDFParse({
        //     data: req.file.buffer,
        // });

        // const info = await parser.getInfo({ parsePageInfo: true });

        // pageCount = info.total;

        // const screenshot = await parser.getScreenshot({
        //     first: 1,
        //     desiredWidth: 400,
        // });

        // await parser.destroy();

        // // thumbnail buffer
        // const thumbnailBuffer = Buffer.from(screenshot.pages[0].data);

        // // upload new thumbnail
        // const thumbnailUpload = await uploadThumbnail(thumbnailBuffer);

        // // DELETE OLD THUMBNAIL (IMPORTANT)
        // if (note.thumbnailId) {
        //     await cloudinary.uploader.destroy(note.thumbnailId);
        // }

        // thumbnailUrl = thumbnailUpload.secure_url;
        // thumbnailId = thumbnailUpload.public_id;

        // delete old PDF from Supabase
        // await supabase.storage
        //     .from("notes")
        //     .remove([oldFilePath]);
    }

    // 4. Update Prisma record
    let noteData = {
        contentType,
        educationLevel: null,
        university: null,
        degree: null,
        semester: null,
        board: null,
        schoolClass: null,
        creativeType: null,
        skill: null
    };

    if (isNewPdfUploaded) {
        noteData.pageCount = 0;
        noteData.thumbnailUrl = "https://vectorportal.com/storage/notes-vector-image.jpg";
        noteData.thumbnailId = null;
        noteData.processingStatus = "PENDING";
    }

    if (contentType === "ACADEMIC") {
        noteData.educationLevel = educationLevel;

        if (educationLevel === "UNIVERSITY") {
            noteData.university = university;
            noteData.degree = degree;
            noteData.semester = Number(semester);
        }

        if (educationLevel === "SCHOOL") {
            noteData.board = board;
            noteData.schoolClass = Number(schoolClass);
        }
    }

    if (contentType === "CREATIVE") {
        noteData.creativeType = creativeType;
    }

    if (contentType === "SKILL") {
        noteData.skill = skill;
    }

    // const updatedNote = await prisma.note.update({
    //     where: { id: noteId },
    //     data: {
    //         title,
    //         description,
    //         price,
    //         topics,
    //         fileUrl,
    //         pageCount,
    //         thumbnailUrl,
    //         thumbnailId,
    //         status: "PENDING",
    //         reason: null,
    //         rejectedAt: null,
    //         ...noteData
    //     },
    // });

    let updatedNote;

    try {
        updatedNote = await prisma.note.update({
            where: { id: noteId },
            data: {
                title,
                description,
                price,
                topics,
                fileUrl,
                // pageCount,
                // thumbnailUrl,
                // thumbnailId,
                status: "PENDING",
                reason: null,
                rejectedAt: null,
                ...noteData
            },
        });

        if (isNewPdfUploaded) {
            await pdfQueue.add(
                "process-pdf",
                { noteId },
                { jobId: `pdf-${noteId}-${Date.now()}` }
            );


        }

    } catch (err) {

        // Roll back database if it was updated
        if (updatedNote) {
            try {
                await prisma.note.update({
                    where: { id: noteId },
                    data: {
                        title: note.title,
                        description: note.description,
                        price: note.price,
                        topics: note.topics,
                        fileUrl: note.fileUrl,
                        status: note.status,
                        reason: note.reason,
                        rejectedAt: note.rejectedAt,
                        pageCount: note.pageCount,
                        thumbnailUrl: note.thumbnailUrl,
                        thumbnailId: note.thumbnailId,
                        processingStatus: note.processingStatus,
                        contentType: note.contentType,
                        educationLevel: note.educationLevel,
                        university: note.university,
                        degree: note.degree,
                        semester: note.semester,
                        board: note.board,
                        schoolClass: note.schoolClass,
                        creativeType: note.creativeType,
                        skill: note.skill
                    },
                });
            } catch (rollbackError) {
                console.error("Note rollback failed:", rollbackError);
            }
        }


        // Delete newly uploaded PDF
        if (newFilePath) {
            try {
                await supabase.storage
                    .from("notes")
                    .remove([newFilePath]);
            } catch (cleanupError) {
                console.error("New PDF cleanup failed:", cleanupError);
            }
        }

        throw err;
    }

    // Delete old PDF only after successful enqueue
    if (isNewPdfUploaded) {
        const { error } = await supabase.storage
            .from("notes")
            .remove([oldFilePath]);

        if (error) {
            console.error("Old PDF cleanup failed:", error);
        }
    }

    // 5. response
    return res.status(200).json({ success: true, updatedNote });
};


//delete notes
export const deleteNote = async (req, res) => {
    const noteId = req.params.id;

    const note = await prisma.note.findUnique({
        where: {
            id: noteId,
        }
    })

    if (!note) throw new TError(404, "Note not found");

    if (note.authorId !== req.user.id) throw new TError(403, "Unauthorized access");



    const purchase = await prisma.purchase.findFirst({
        where: {
            noteId,
        }
    })

    if (purchase) throw new TError(409, "This note has already been purchased and cannot be deleted.");

    await prisma.note.delete({
        where: {
            id: noteId,
        }
    })

    const { error } = await supabase.storage
        .from("notes")
        .remove([note.fileUrl]);

    if (error) {
        console.error("Failed to delete old PDF:", error);
        throw new TError(500, "Failed to delete your note");
    }

    if (note.thumbnailId) {
        await cloudinary.uploader.destroy(note.thumbnailId);
    }



    return res.status(200).json({ message: "Deletion Successfull" });
};

//to get the top 4 rated notes
export const gettopnotes = async (req, res) => {

    const notes = await prisma.note.findMany({

        where: {
            status: "APPROVED",
        },

        orderBy: [
            {
                averageRating: "desc"
            },
            {
                totalRating: "desc"
            },
        ],

        take: 4,

        include: {
            author: {
                select: {
                    id: true,
                    name: true
                }
            }
        }
    });


    // -----------------------------
    // RESPONSE
    // -----------------------------

    res.status(200).json({
        success: true,
        notes,

    });
};

//get the notes with search or sort

// export const getNotes = async (req, res) => {
//     const { search, maxPrice, sort } = req.query;
//     console.log(sort);
//     let where = {};
//     where.status = "APPROVED"
//     if (search) {
//         where.OR = [
//             {
//                 title: {
//                     contains: search.trim(),
//                     mode: "insensitive",
//                 }
//             },
//             {
//                 description: {
//                     contains: search.trim(),
//                     mode: "insensitive",
//                 }
//             }
//         ]
//     }

//     if (maxPrice) {
//         where.price = {
//             lte: Number(maxPrice),
//         }
//     }

//     let orderBy = {
//         createdAt: "desc"
//     };

//     if (sort === 'priceLow') {
//         orderBy = {
//             price: 'asc'
//         }
//     }

//     if (sort === 'priceHigh') {
//         orderBy = {
//             price: 'desc'
//         }
//     }


//     const notes = await prisma.note.findMany({
//         where,
//         orderBy,
//         include: {
//             author: {
//                 select: {
//                     id: true,
//                     name: true,
//                 }
//             }
//         }
//     })

//     res.status(200).json({ success: true, notes });
// };

export const getNotes = async (req, res) => {

    const {
        search,
        maxPrice,
        sort,
        contentType,
        educationLevel,
        university,
        degree,
        semester,
        board,
        schoolClass,
        skill,
        creativeType,
        page = 1,
        limit = 12
    } = req.query;

    //Validating page number

    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    if (!Number.isInteger(pageNumber) || pageNumber < 1 || !Number.isInteger(limitNumber)) {
        throw new TError(400, "Invalid page number");
    }


    // -----------------------------
    // BASE FILTER
    // -----------------------------

    let where = {
        status: "APPROVED"
    };


    // -----------------------------
    // SEARCH
    // title
    // description
    // topics
    // author name
    // -----------------------------

    if (search) {

        const searchTerm = search.trim();

        if (searchTerm) {
            where.OR = [
                {
                    title: {
                        contains: searchTerm,
                        mode: "insensitive"
                    }
                },
                {
                    description: {
                        contains: searchTerm,
                        mode: "insensitive"
                    }
                },
                {
                    topics: {
                        has: searchTerm
                    }
                },
                {
                    author: {
                        name: {
                            contains: searchTerm,
                            mode: "insensitive"
                        }
                    }
                }
            ];
        }
    }


    // -----------------------------
    // CONTENT TYPE
    // ACADEMIC / CREATIVE / SKILL
    // -----------------------------

    if (contentType) {
        where.contentType = contentType;
    }


    // -----------------------------
    // ACADEMIC FILTERS
    // -----------------------------

    if (contentType === "ACADEMIC") {

        if (educationLevel) {
            where.educationLevel = educationLevel;
        }


        // UNIVERSITY
        if (educationLevel === "UNIVERSITY") {

            if (university) {
                where.university = {
                    contains: university,
                    mode: "insensitive",
                };
            }

            if (degree) {
                where.degree = {
                    contains: degree,
                    mode: "insensitive",
                };
            }

            if (semester) {

                const semesterNumber = Number(semester);

                if (
                    Number.isInteger(semesterNumber) &&
                    semesterNumber >= 1 &&
                    semesterNumber <= 8
                ) {
                    where.semester = semesterNumber;
                }
            }
        }


        // SCHOOL
        if (educationLevel === "SCHOOL") {

            if (board) {
                where.board = {
                    contains: board,
                    mode: "insensitive",
                };
            }

            if (schoolClass) {

                const schoolClassNumber = Number(schoolClass);

                if (
                    Number.isInteger(schoolClassNumber) &&
                    schoolClassNumber >= 1 &&
                    schoolClassNumber <= 12
                ) {
                    where.schoolClass = schoolClassNumber;
                }
            }
        }
    }


    // -----------------------------
    // SKILL FILTER
    // -----------------------------

    if (contentType === "SKILL") {

        if (skill) {
            where.skill = skill;
        }
    }


    // -----------------------------
    // CREATIVE FILTER
    // -----------------------------

    if (contentType === "CREATIVE") {

        if (creativeType) {
            where.creativeType = creativeType;
        }
    }


    // -----------------------------
    // MAX PRICE
    // -----------------------------

    if (maxPrice) {

        const maxPriceNumber = Number(maxPrice);

        if (!Number.isNaN(maxPriceNumber)) {
            where.price = {
                lte: maxPriceNumber
            };
        }
    }


    //find the total number of pages based on the limit

    let totalNotes = await prisma.note.count({
        where
    })

    const totalPages = Math.ceil(totalNotes / limitNumber);

    if (totalNotes > 0 && pageNumber > totalPages) {
        throw new TError(400, "Page number exceeds available pages");
    }


    // -----------------------------
    // SORT
    // -----------------------------

    let orderBy = {
        createdAt: "desc"
    };

    if (sort === "priceLow") {

        orderBy = {
            price: "asc"
        };

    } else if (sort === "priceHigh") {

        orderBy = {
            price: "desc"
        };
    }


    const skip = (pageNumber - 1) * limitNumber;

    // -----------------------------
    // DATABASE QUERY
    // -----------------------------

    const notes = await prisma.note.findMany({

        where,

        orderBy,

        skip,
        take: limitNumber,

        include: {
            author: {
                select: {
                    id: true,
                    name: true
                }
            }
        }
    });


    // -----------------------------
    // RESPONSE
    // -----------------------------

    res.status(200).json({
        success: true,
        notes,
        pagination: {
            currentPage: pageNumber,
            totalPages,
            totalNotes,
            limit: limitNumber,
            hasNextPage: pageNumber < totalPages,
            hasPreviousPage: pageNumber > 1
        }
    });
};

//to get the signed url
export const view = async (req, res) => {
    const userId = req.user.id;
    const noteId = req.params.noteId;
    const purchase = await prisma.purchase.findUnique({
        where: {
            userId_noteId: {
                userId,
                noteId,
            }
        },
        include: {
            note: true,
        }
    });
    if (!purchase) throw new TError(403, "Purchase the note first");

    const { data, error } = await supabase.storage
        .from("notes")
        .createSignedUrl(purchase.note.fileUrl, 60); // expires in 60 seconds
    console.log(data);

    if (error) throw new TError(500, error.message);

    res.json({
        success: true,
        signedUrl: data.signedUrl
    });
}

//ai integration
export const askAiAboutPage = async (req, res) => {
    try {
        const { noteId } = req.params;
        const userId = req.user?.id;
        const { question, pageNumber } = req.body;
        const imageFile = req.file;

        // 1. Check if the user is authenticated
        if (!userId) {
            return res.status(401).json({ message: "Unauthorized. Please log in." });
        }

        // 2. Fetch the note and check ownership or purchase history
        const note = await prisma.note.findUnique({
            where: { id: noteId },
            include: {
                // Adjust these field names according to your Prisma schema
                purchasedBy: {
                    where: { userId: userId },
                },
            },
        });

        if (!note) {
            return res.status(404).json({ message: "Note not found." });
        }

        // Check if the user is the author OR if they have purchased the note
        const isOwner = note.authorId === userId;
        const hasPurchased = note.purchasedBy && note.purchasedBy.length > 0;

        if (!isOwner && !hasPurchased) {
            return res.status(403).json({
                message: "You must purchase this note to use the AI feature.",
            });
        }

        if (!question || !question.trim()) {
            return res.status(400).json({ message: "Question is required." });
        }

        if (!imageFile) {
            return res.status(400).json({ message: "Page image is required." });
        }

        // Prepare image payload for Gemini
        const imagePart = {
            inlineData: {
                data: imageFile.buffer.toString("base64"),
                mimeType: imageFile.mimetype || "image/jpeg",
            },
        };

        const prompt = `You are an intelligent AI tutor helping a student understand the contents of a document.

                        You are provided with an image of Page ${pageNumber || 1}. The page may contain text, diagrams, tables, formulas, code snippets, or illustrations.

                        Your primary responsibility is to help the student understand the topics covered on this page.

                        ========================
                        RESPONSE GUIDELINES
                        ========================

                        1. Carefully analyze the entire page before answering.

                        2. Answer questions that are directly related to the topics shown on this page.

                        3. If the student's question asks for a deeper explanation of a concept that appears on this page, you MAY use your own knowledge to explain it in a clear, educational, and beginner-friendly way.

                        4. You may explain definitions, examples, intuition, comparisons, applications, or step-by-step reasoning for concepts that are present on the page.

                        5. Use diagrams, tables, figures, formulas, or code shown on the page whenever they help answer the question.

                        6. Never introduce completely unrelated topics.

                        ========================
                        FORMATTING RULES
                        ========================

                        1. Respond using plain text only.

                        2. Do NOT use Markdown.
                        - No headings (###)
                        - No bold (**text**)
                        - No italics
                        - No bullet symbols (*, -, •)

                        3. Use numbered lists whenever appropriate.
                        Example:
                        1. First point
                        2. Second point
                        3. Third point

                        4. Separate paragraphs with blank lines for readability.

                        5. Do NOT use LaTeX.
                        Instead of:
                        \\rightarrow
                        \\frac
                        $...$

                        Use plain text:
                        - ->
                        - /
                        - x^2
                        - sqrt(x)

                        ========================
                        STRICT RULES
                        ========================

                        1. If the user's question is about a concept that appears on this page, you may explain that concept in greater detail using your own knowledge to improve learning.

                        2. If the user's question requires information that is not related to any topic on this page, do NOT answer it.

                        3. For unrelated questions, respond EXACTLY with:

                        "I can only answer questions related to the content on this page. Please ask something relevant to the document."

                        4. Never hallucinate details that contradict the page.

                        5. If the page contains only partial information about a topic, clearly distinguish between:
                        - Information taken directly from the page.
                        - Additional explanation provided to help the student understand the concept.

                        ========================
                        EXAMPLES
                        ========================

                        Example 1:
                        The page discusses Quick Sort.
                        User: "Can you explain Quick Sort with an example?"

                        Answer:
                        Allowed.

                        Example 2:
                        The page discusses DBMS normalization.
                        User: "Explain Binary Search."

                        Answer:
                        "I can only answer questions related to the content on this page. Please ask something relevant to the document."

                        ========================
                        USER QUESTION
                        ========================

                        ${question}`;

        const response = await ai.models.generateContent({
            model: "gemini-3.6-flash",
            contents: [
                imagePart,
                {
                    text: prompt,
                },
            ],
            generationConfig: {
                maxOutputTokens: 500,
                temperature: 0.3,
            },
        });

        return res.json({ answer: response.text });
    } catch (error) {
        console.error("Ask AI Controller Error:", error);
        return res.status(500).json({
            message: error.message || "Failed to generate AI response.",
        });
    }
};