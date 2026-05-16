import { Server } from 'socket.io';

export function initSocket(httpServer) {
  const io = new Server(httpServer, {
    cors: {
      origin: process.env.CLIENT_ORIGIN?.split(',') ?? true,
      credentials: true,
    },
  });

  io.on('connection', (socket) => {
    socket.on('join', ({ userId }) => {
      if (userId) socket.join(`user:${userId}`);
    });
  });

  return io;
}

