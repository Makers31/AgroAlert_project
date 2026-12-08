const redis = require("redis");

let client;

async function connectRedis() {
  client = redis.createClient({
    url: process.env.REDIS_URL || "redis://localhost:6379",
  });

  client.on("error", (err) => {
    console.error("Redis Client Error:", err);
  });

  client.on("connect", () => {
    console.log("✅ Redis connected");
  });

  await client.connect();
  return client;
}

function getRedisClient() {
  if (!client) {
    throw new Error("Redis client not initialized. Call connectRedis() first.");
  }
  return client;
}

module.exports = { connectRedis, getRedisClient };