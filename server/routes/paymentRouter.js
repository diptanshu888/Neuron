import express from 'express';
import { authenticate } from '../middlewares/authenticate.js';
import { asyncWrap } from '../middlewares/asyncWrap.js';
import { createOrder, verifyPayment } from '../controllers/paymentController.js';

const router=express.Router();

router.post("/create-order/:noteId",authenticate,asyncWrap(createOrder));

router.post("/verify",authenticate,asyncWrap(verifyPayment));

export default router;