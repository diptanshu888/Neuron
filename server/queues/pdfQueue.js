import {Queue} from "bullmq";
import {redis} from "../config/redis.js";

export const pdfQueue=new Queue("pdf-processing", {
    connection:redis,
    defaultJobOptions: {
        attempts: 3,
        backoff: {
            type: "exponential",
            delay: 2000,
        },
        removeOnComplete: 100,
        removeOnFail: 500,
    },
});