import { io, Socket } from 'socket.io-client';
import { auth } from './firebase';

let socket: Socket | null = null;

export const getSocket = async () => {
  if (!socket) {
    const userId = await auth.currentUser?.uid;
    socket = io(process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:5000/notes', {
      auth: { userId },
      transports: ['websocket'],
    });
    socket && console.log(`socket connected successfully : ${(socket.auth as any).userId}`);
  }
  return socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};