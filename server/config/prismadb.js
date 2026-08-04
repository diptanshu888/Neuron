import { Connection } from 'pg';
import {prisma} from '../lib/prisma.js';

export async function connectDB(){
    try{
        await prisma.$connect();
        console.log("Database connected");
    }
    catch(err){
        console.error("Database connection failed");
        console.error(err);
        process.exit(1);
    }
}