import Redis from "ioredis"; //import the ioredis libraries

export const redis = new Redis(process.env.REDIS_URL, {//creates a redis connection
    maxRetriesPerRequest: null
});

redis.on("connect", () => {//runs when the connection is established
    console.log("Redis connected successfully");
});

redis.on("error", (err) => {
    console.log("Redis connection error:", err);
});

