import http from 'http';
import dotenv from 'dotenv';

import { createApp } from './app.js';
import { connectMongo } from './config/db.js';
import { connectRedis } from './config/redis.js';
import { initCloudinary } from './config/cloudinary.js';
import { initSocket } from './socket/socket.js';
import { logger } from './utils/logger.js';

dotenv.config();

const PORT = process.env.PORT || 4000;

async function bootstrap() {
  await connectMongo();
  await connectRedis();
  initCloudinary();

  const app = createApp();
  const server = http.createServer(app);
  initSocket(server);

  server.listen(PORT, () => {
    logger.info(`Server listening on :${PORT}`);
  });
}

bootstrap().catch((err) => {
  logger.error({ err }, 'Failed to bootstrap server');
  process.exit(1);
});

