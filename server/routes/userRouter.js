import express from 'express';
import { bankDetails, editBankDetails, editProfile, getCurrentUser, loginUser, profile, registeruser, userLogout } from '../controllers/userController.js';
import { asyncWrap } from '../middlewares/asyncWrap.js';
import { loginSchema, registerSchema } from '../validators/userValidator.js';
import { validate } from '../middlewares/validate.js';
import { authenticate } from '../middlewares/authenticate.js';

const router=express.Router();

router.post('/signup',validate(registerSchema),asyncWrap(registeruser));

router.post('/login',validate(loginSchema),asyncWrap(loginUser));

router.post('/logout',userLogout);

router.get('/me',authenticate,asyncWrap(getCurrentUser));

//for bank details
router.post('/add-bank-details',authenticate,asyncWrap(bankDetails));

router.get("/profile",authenticate,asyncWrap(profile));

//to edit the profile
router.patch("/profile",authenticate,asyncWrap(editProfile));

//to edit bank details
router.patch("/bank-details",authenticate,asyncWrap(editBankDetails));


export default router;