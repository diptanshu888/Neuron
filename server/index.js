import express from 'express';
import cors from 'cors';
import 'dotenv/config';
//setting cookies
import cookieParser from 'cookie-parser';

//connecting database
import { connectDB } from './config/prismadb.js';
import connectCloudinary from './config/cloudinary.js';

//importing routes
import notesRoute from './routes/notesRouter.js'
import userRoute from './routes/userRouter.js'
import purchaseRoute from './routes/purchaseRouter.js'
import paymentRoute from './routes/paymentRouter.js'
import adminRoute from './routes/adminRoutes.js'
import reviewRoute from './routes/reviewRouter.js'
import { errorHandler } from './middlewares/errorHandler.js';

import { startRejectedNotesCleanup } from "./cron/deleteRejectedNotes.js";

const app=express();
await connectDB();
connectCloudinary();

export const cleanupTask=startRejectedNotesCleanup();

//middlewares
app.use(express.json());
app.use(cors({
    origin:process.env.CLIENT_URL,
    credentials:true
}));

app.use(cookieParser());//so that cookies are sent with every request

//api endpoints
app.get('/',(req,res)=>{
    res.send('API working')
});

// app.get('/api/jokes',(req,res)=>{
//     const jokes=["meow","bhow","euuu"];
//     res.send(jokes);
// })

app.use("/notes",notesRoute);
app.use("/auth",userRoute);
app.use("/purchase",purchaseRoute);
app.use("/payment",paymentRoute);
app.use("/admin",adminRoute);
app.use("/review",reviewRoute);



app.use(errorHandler);


const port=process.env.PORT;

export const server=app.listen(port, ()=>{
console.log(`Serve at http://localhost:${port}`);
})


