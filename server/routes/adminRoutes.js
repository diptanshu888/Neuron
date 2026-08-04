import express from "express";
import { authenticate } from "../middlewares/authenticate.js";
import { isAdmin } from "../middlewares/isAdmin.js";
import { approveNote, getPendingNotes, rejectNote, getPendingPayouts, markAuthorPaid, getDashboard, viewNote } from "../controllers/adminController.js";
import { asyncWrap } from '../middlewares/asyncWrap.js';

const router = express.Router();

router.use(authenticate);
router.use(isAdmin);

//notes pending to be reviewed
router.get("/pending-notes", asyncWrap(getPendingNotes));
//to approve a note
router.patch("/approve/:noteId",asyncWrap(approveNote));
//to reject a note
router.patch("/reject/:noteId",asyncWrap(rejectNote));
//to view all the pending payouts
router.get("/pending-payouts", asyncWrap(getPendingPayouts));
//to mark the payouts as paid
router.patch("/pay-author/:authorId",asyncWrap(markAuthorPaid));

//to get the dashboard details
router.get("/dashboard",getDashboard);

//to view the note before approving
router.get("/view/:noteId",asyncWrap(viewNote))

export default router;