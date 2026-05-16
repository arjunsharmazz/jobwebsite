import { createClient } from 'redis';
import { logger } from '../utils/logger.js';

let client;

export function getRedis() {
  return client;
}

export async function connectRedis() {
  const url = process.env.REDIS_URL;
  if (!url) {
    logger.warn('REDIS_URL not set; redis disabled');
    return null;
  }

  client = createClient({ url });
  client.on('error', (err) => logger.error({ err }, 'Redis error'));
  await client.connect();
  logger.info('Redis connected');
  return client;
}

