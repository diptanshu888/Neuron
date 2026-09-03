import express from 'express';
import { upload, uploadImage } from '../middlewares/multer.js';
import {addNotes, deleteNote, getNotes, getSelectedNote, getAuthorNotes, updateNote, view, askAiAboutPage, gettopnotes} from '../controllers/notesController.js';
import { asyncWrap } from '../middlewares/asyncWrap.js';
import { authenticate } from '../middlewares/authenticate.js';
import { validateAuthor } from '../middlewares/validateAuthor.js';


const router=express.Router();




//ai integration
router.post("/:noteId/ask-ai",authenticate, uploadImage.single("image"), asyncWrap(askAiAboutPage));

// router.post("/",upload.single('noteFile'),addNotes);
router.post("/", authenticate ,(req, res, next) => {
    upload.single("noteFile")(req, res, (err) => {
        if (err) {
            console.error("UPLOAD ERROR:");
            console.error(err);

            return res.status(500).json({
                message: err.message,
                error: err,
            });
        }

        next();
    });
}, asyncWrap(addNotes));


//get all the notes
router.get("/",asyncWrap(getNotes));

//get top notes
router.get("/top",asyncWrap(gettopnotes));

//get the notes of current user
router.get("/my",authenticate,asyncWrap(getAuthorNotes));

//get the selected note
router.get("/:id",validateAuthor,asyncWrap(getSelectedNote));

//updation of note
router.patch("/update/:id",authenticate,upload.single("noteFile"),asyncWrap(updateNote));

//deletion of note if not purchased
router.delete("/delete/:id",authenticate,asyncWrap(deleteNote));

//to enable user to view purchased pdf
router.get("/view/:noteId",authenticate,asyncWrap(view));



export default router;

