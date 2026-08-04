import { TError } from '../ErrorClass/TError.js';
import { prisma } from '../lib/prisma.js';

export const postReview = async (req, res) => {
    const userId = req.user.id;
    const noteId = req.params.noteId;

    const note = await prisma.note.findFirst({
        where: {
            id: noteId,
            authorId: userId,
        }
    })

    if (note) throw new TError(403, "You cannot review your own notes");


    const purchase = await prisma.purchase.findFirst({
        where: {
            userId,
            noteId,
        },
    });

    if (!purchase) {
        throw new TError(403, "Purchase the note before writing a review");
    }

    const existingReview = await prisma.review.findUnique({
        where: {
            userId_noteId: {
                userId,
                noteId,
            },
        },
    });

    if (existingReview) {
        throw new TError(400, "You have already reviewed this note");
    }

    const { comment } = req.body;
    const rating = Number(req.body.rating);

    if (!rating || rating < 1 || rating > 5) {
        throw new TError(400, "Rating must be between 1 and 5");
    }

    if (!comment?.trim()) {
        throw new TError(400, "Comment cannot be empty");
    }

    const review = await prisma.review.create({
        data: {
            userId,
            noteId,
            rating,
            comment,
        },
        include: {
            user: {
                select: {
                    name: true,
                },
            },
        },
    });

    res.status(201).json({
        success: true,
        review,
    });
};

export const getReviews = async (req, res) => {

    const noteId = req.params.noteId;
    const userId = req.user?.id;

    const reviews = await prisma.review.findMany({
        where: {
            noteId,
        },
        include: {
            user: {
                select: {
                    name: true,
                },
            },
        },
        orderBy: {
            createdAt: "desc",
        },
    });

    const averageRating = await prisma.review.aggregate({
        where: {
            noteId,
        },
        _avg: {
            rating: true,
        },
    });

    const totalReviews = await prisma.review.count({
        where: {
            noteId,
        },
    });

    let userReview = null;

    if (userId) {

        userReview = await prisma.review.findUnique({
            where: {
                userId_noteId: {
                    userId,
                    noteId,
                },
            },
            include: {
                user: {
                    select: {
                        name: true,
                    },
                },
            },
        });

    }

    res.status(200).json({
        success: true,
        reviews,
        averageRating: averageRating._avg.rating || 0,
        totalReviews,
        userReview,
    });

};

export const editReview = async (req, res) => {
    const userId = req.user.id;
    const reviewId = req.params.reviewId;

    const { rating, comment } = req.body;

    if (!rating || rating < 1 || rating > 5) {
        throw new TError(400, "Rating must be between 1 and 5");
    }

    if (!comment?.trim()) {
        throw new TError(400, "Comment cannot be empty");
    }

    const review = await prisma.review.findUnique({
        where: {
            id: reviewId,
        },
    });

    if (!review) {
        throw new TError(404, "Review not found");
    }

    if (review.userId !== userId) {
        throw new TError(403, "You are not authorized to edit this review");
    }

    const updatedReview = await prisma.review.update({
        where: {
            id: reviewId,
        },
        data: {
            rating,
            comment,
        },
    });

    res.status(200).json({
        success: true,
        review: updatedReview,
    });
};

export const deleteReview = async (req, res) => {
    const userId = req.user.id;
    const reviewId = req.params.reviewId;

    const review = await prisma.review.findUnique({
        where: {
            id: reviewId,
        },
    });

    if (!review) {
        throw new TError(404, "Review not found");
    }

    if (review.userId !== userId) {
        throw new TError(403, "You are not authorized to delete this review");
    }

    await prisma.review.delete({
        where: {
            id: reviewId,
        },
    });

    res.status(200).json({
        success: true,
        message: "Review deleted successfully",
    });
};