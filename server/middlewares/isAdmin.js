import { TError } from "../ErrorClass/TError.js"

export const isAdmin=async(req,res,next)=>{
    if(req.user.role!=="ADMIN")
        throw new TError(403,"Access Denied");
    next();
}