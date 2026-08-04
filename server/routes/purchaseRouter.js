import express from 'express'
import { isPurchased, myPurchase, notePurchase } from '../controllers/purchaseController.js';
import { asyncWrap } from '../middlewares/asyncWrap.js';
import { authenticate } from '../middlewares/authenticate.js';

const router=express.Router();

//to purchase the note
router.post('/:noteId',authenticate,asyncWrap(notePurchase));

//to find all the notes purchased by the user
router.get('/my-purchases',authenticate,asyncWrap(myPurchase));

//to check if a note is purchased by the user or not
router.get('/status/:noteId',authenticate,asyncWrap(isPurchased));



export default router;