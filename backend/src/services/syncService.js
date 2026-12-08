/**
 * Sync Service - Offline/online synchronization
 * 
 * Handles queued actions when the client is offline,
 * and processes them when connectivity is restored.
 */

const { getRedisClient } = require("../config/redis");

// Queue an action for later sync
const queueAction = async (userId, actionType, payload) => {
  const client = getRedisClient();
  const queueKey = `sync_queue:${userId}`;
  const action = {
    id: Date.now(),
    type: actionType,
    payload,
    createdAt: new Date().toISOString(),
  };
  await client.rPush(queueKey, JSON.stringify(action));
  return action;
};

// Process queued actions for a user
const processQueue = async (userId) => {
  const client = getRedisClient();
  const queueKey = `sync_queue:${userId}`;
  const queued = await client.lRange(queueKey, 0, -1);

  const results = [];
  for (const item of queued) {
    const action = JSON.parse(item);
    // Process each action (API call, DB write, SMS, etc.)
    results.push(action);
  }

  await client.del(queueKey);
  return results;
};

// Get queue length
const getQueueLength = async (userId) => {
  const client = getRedisClient();
  const queueKey = `sync_queue:${userId}`;
  return await client.lLen(queueKey);
};

module.exports = { queueAction, processQueue, getQueueLength };