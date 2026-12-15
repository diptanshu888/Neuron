import { TError } from "../ErrorClass/TError.js";
import { prisma } from "../lib/prisma.js";
import { supabase } from "../config/supabase.js";
import { sendEmail } from "../utils/sendEmail.js";
import { noteApprovedEmail, noteRejectedEmail } from "../utils/emailTemplates.js";

export const getPendingNotes = async (req, res) => {
    const pendingNotes = await prisma.note.findMany({
        where: {
            status: "PENDING",
            processingStatus: "COMPLETED",
        },
        include: {
            author: {
                select: {
                    id: true,
                    email: true,
                    name: true,
                }
            },
        },
        orderBy: {
            createdAt: "desc",
        }
    });

    // console.log(pendingNotes);

    res.status(200).json({ success: true, pendingNotes });
}

export const approveNote = async (req, res) => {
    const { noteId } = req.params;

    const note = await prisma.note.findUnique({
        where: {
            id: noteId,
        }
    })



    if (!note) throw new TError(400, "Note not found");

    if (note.status !== "PENDING") {
        throw new TError(400, "This note has already been reviewed.");
    }

    const approve = await prisma.note.update({
        where: {
            id: noteId,
        },
        data: {
            status: "APPROVED",
        },
        include: {
            author: {
                select: {
                    email: true
                }
            }
        }
    })

    try {
        await sendEmail({
            to: approve.author.email,
            subject: "Your note has been approved - Neuron",
            html: noteApprovedEmail(approve.title),
        });

        console.log("Note approval email sent:", noteId);
    } catch (error) {
        console.error("Failed to send approval email:", error);
    }

    res.status(200).json({ success: true, approve })
}

export const rejectNote = async (req, res) => {
    const { noteId } = req.params;

    const note = await prisma.note.findUnique({
        where: {
            id: noteId,
        }
    })

    if (!note) throw new TError(400, "Note not found");

    if (note.status !== "PENDING") {
        throw new TError(400, "This note has already been reviewed.");
    }

    const { reason } = req.body;
    const reject = await prisma.note.update({
        where: {
            id: noteId,
        },
        data: {
            status: "REJECTED",
            reason,
            rejectedAt: new Date(),
        },
        include: {
            author: {
                select: {
                    email: true
                }
            }
        }
    });

    try {
        await sendEmail({
            to: reject.author.email,
            subject: "Your note has been rejected - Neuron",
            html: noteRejectedEmail(reject.title, reject.reason),
        });

        console.log("Note rejection email sent:", noteId);
    } catch (error) {
        console.error("Failed to send rejection email:", error);
    }

    res.status(200).json({ success: true, reject });
}


export const getPendingPayouts = async (req, res) => {
    const purchases = await prisma.purchase.findMany({
        where: {
            paidToAuthor: false,
        },
        select: {
            pricePaid: true,
            note: {
                select: {
                    author: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                            bankdetails: {
                                select: {
                                    accountHolderName: true,
                                    bankName: true,
                                    accountNumber: true,
                                    ifscCode: true,
                                    upiId: true,
                                },
                            },
                        },
                    },
                },
            },
        },
    });

    const payouts = {};

    for (const purchase of purchases) {
        const author = purchase.note.author;

        if (!payouts[author.id]) {
            payouts[author.id] = {
                authorId: author.id,
                authorName: author.name,
                email: author.email,

                bankDetails: author.bankdetails,

                totalAmount: 0,
                purchaseCount: 0,
            };
        }

        payouts[author.id].totalAmount += purchase.pricePaid;
        payouts[author.id].purchaseCount++;
    }

    res.status(200).json({
        success: true,
        payouts: Object.values(payouts),
    });
};

export const markAuthorPaid = async (req, res) => {
    const { authorId } = req.params;

    // Find all notes uploaded by this author
    const notes = await prisma.note.findMany({
        where: {
            authorId,
        },
        select: {
            id: true,
        },
    });

    if (notes.length === 0) {
        throw new TError(404, "Author has no notes");
    }

    const noteIds = notes.map((note) => note.id);

    // Mark every unpaid purchase as paid
    const result = await prisma.purchase.updateMany({
        where: {
            noteId: {
                in: noteIds,
            },
            paidToAuthor: false,
        },
        data: {
            paidToAuthor: true,
            paidAt: new Date(),
        },
    });

    res.status(200).json({
        success: true,
        message: "Payment marked successfully",
        updatedPurchases: result.count,
    });
};

export const getDashboard = async (req, res) => {

    const pendingReviews = await prisma.note.count({
        where: {
            status: "PENDING",
        },
    });

    const approvedNotes = await prisma.note.count({
        where: {
            status: "APPROVED",
        },
    });

    const purchases = await prisma.purchase.findMany({
        where: {
            paidToAuthor: false,
        },
        select: {
            note: {
                select: {
                    authorId: true,
                },
            },
        },
    });

    const uniqueAuthors = new Set(
        purchases.map((purchase) => purchase.note.authorId)
    );

    const pendingPayments = uniqueAuthors.size;

    const sales = await prisma.purchase.aggregate({
        _sum: {
            pricePaid: true,
        },
    });

    const dashboard = {
        pendingReviews,
        approvedNotes,
        pendingPayments,
        totalSales: sales._sum.pricePaid ?? 0,
    };

    res.status(200).json({
        success: true,
        dashboard,
    });

};


export const viewNote = async (req, res) => {
    const { noteId } = req.params;

    const note = await prisma.note.findUnique({
        where: {
            id: noteId,
        },
    });

    if (!note) {
        return res.status(404).json({
            message: "Note not found",
        });
    }

    const { data, error } = await supabase.storage
        .from("notes")
        .createSignedUrl(note.fileUrl, 60 * 30); // 30 minutes

    if (error) {
        return res.status(500).json({
            message: "Unable to generate signed URL",
        });
    }

    res.json({
        signedUrl: data.signedUrl,
    });
};