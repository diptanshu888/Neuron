import multer from "multer";
import { TError } from "../ErrorClass/TError.js";

const storage = multer.memoryStorage();//creating space in ram of server for storage 

const fileFilter=(req,file,cb)=>{
    if(file.mimetype==='application/pdf')cb(null,true);//checks whether the file is pdf or not 
    else cb(new TError(400, "Only PDF files are allowed."), false);
}

const imageFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new TError(400, "Only image files (PNG/JPEG) are allowed for AI questions."), false);
};



export const upload = multer({
    storage,
    fileFilter,
    limits:{
        fileSize:5*1024*1024, //5MB
    },
});

export const uploadImage = multer({
    storage,
    fileFilter: imageFilter,
    limits: {
        fileSize: 10 * 1024 * 1024, // 10MB
    },
});