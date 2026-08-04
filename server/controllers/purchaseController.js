import { TError } from '../ErrorClass/TError.js';
import { prisma } from '../lib/prisma.js';

export const notePurchase = async (req, res) => {
    const userId = req.user.id;

    const noteId = req.params.noteId;

    const note = await prisma.note.findUnique({
        where: {
            id: noteId,
        }
    })
    if (!note) throw new TError(404, "Note not found");
    if (note.authorId === userId) throw new TError(400, "You cannot purchase your own notes");

    const existingPurchase = await prisma.purchase.findFirst({
        where: {
            userId,
            noteId,
        }
    })
    if (existingPurchase) throw new TError(400, "Note already purchased")


    const purchase = await prisma.purchase.create({
        data: {
            userId: userId,
            noteId: noteId,
            pricePaid: note.price,
        }
    })

    res.status(201).json({ success: true, purchase });
}

export const myPurchase = async (req, res) => {
    const userId = req.user.id;
    const purchases = await prisma.purchase.findMany({
        where: {
            userId,
        },
        orderBy: {
            boughtAt: "desc",
        },
        select: {
            id: true,
            boughtAt: true,
            note: {
                select: {
                    id: true,
                    title: true,
                    price: true,
                    fileUrl: true,
                    authorId: true,
                    pageCount:true,
                    author: {
                        select: {
                            name: true,
                        }
                    }
                },

            },

        },
    });
    console.log(purchases);
    res.status(200).json({ success: true, purchases });
}

export const isPurchased = async (req, res) => {
    const userId = req.user.id;

    const noteId = req.params.noteId;

    //checking if the user has purchased the note or not
    const purchase = await prisma.purchase.findFirst({
        where: {
            userId,
            noteId,
        }
    })
    res.status(200).json({ success: true, purchase });

}