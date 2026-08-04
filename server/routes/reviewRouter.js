import express from 'express';
import { authenticate } from '../middlewares/authenticate.js';
import { deleteReview, editReview, getReviews, postReview } from '../controllers/reviewController.js';
import { asyncWrap } from '../middlewares/asyncWrap.js';
import { validateAuthor } from '../middlewares/validateAuthor.js';
const router=express.Router();

router.post("/:noteId", authenticate, asyncWrap(postReview));

router.get("/:noteId", validateAuthor,asyncWrap(getReviews));

router.patch("/:reviewId", authenticate, asyncWrap(editReview));

router.delete("/:reviewId", authenticate, asyncWrap(deleteReview));

export default router;