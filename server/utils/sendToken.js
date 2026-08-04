import jwt from 'jsonwebtoken';
import { TError } from "../ErrorClass/TError.js";

export const sendToken=(res,user)=>{

    if(!process.env.JWT_SECRET)throw new TError(500,"JWT_SECRET is not configured");


    const token=jwt.sign({
        id:user.id,
        role:user.role,
    },process.env.JWT_SECRET,{//we do userId.id bcoz userId is an object which contains id
        expiresIn:"7d",
    });

    return res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV==="production",      // true when using HTTPS in production
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",    // good default for same-site frontend/backend
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    })
    .status(201)
    .json({
        success: true,
        user,
    });
}