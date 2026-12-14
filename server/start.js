
import "dotenv/config";

import { server, cleanupTask } from "./index.js";
import { pdfWorker } from "./workers/pdfWorker.js";
import { pdfQueue } from "./queues/pdfQueue.js";
import { redis } from "./config/redis.js";
import { prisma } from "./lib/prisma.js";

let isShuttingDown = false;

const shutdown = async (signal) => {
    if (isShuttingDown) return;

    isShuttingDown = true;
    console.log(`${signal} received. Shutting down application...`);

    try {
        // 1. Stop accepting new HTTP requests
        await new Promise((resolve, reject) => {
            server.close((err) => {
                if (err) reject(err);
                else resolve();
            });
        });

        console.log("HTTP server closed");

        // 2. Stop the cron task
        cleanupTask.stop();
        console.log("Cron task stopped");

        // 3. Close BullMQ worker and queue
        await pdfWorker.close();
        console.log("BullMQ worker closed");

        await pdfQueue.close();
        console.log("BullMQ queue closed");

        // 4. Close Redis
        await redis.quit();
        console.log("Redis connection closed");

        // 5. Disconnect Prisma
        await prisma.$disconnect();
        console.log("Prisma disconnected");

        console.log("Application shutdown completed");
        process.exit(0);

    } catch (error) {
        console.error("Error during shutdown:", error);
        process.exit(1);
    }
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
