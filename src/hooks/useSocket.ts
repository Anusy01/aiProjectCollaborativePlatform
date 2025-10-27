import { useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';

export const useSocket = (url: string = 'ws://localhost:3001') => {
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    // In a real app, you'd connect to your Socket.IO server
    socketRef.current = io(url, {
      autoConnect: false,
    });

    // For demo purposes, we'll simulate socket events
    const mockSocket = {
      on: (event: string, callback: Function) => {
        // Simulate real-time events
        setTimeout(() => {
          if (event === 'user-joined') {
            callback({ userId: 'mock-user', name: 'Demo User' });
          }
        }, 1000);
      },
      emit: (event: string, data: any) => {
        console.log(`Socket emit: ${event}`, data);
      },
      disconnect: () => {},
    };

    return () => {
      socketRef.current?.disconnect();
    };
  }, [url]);

  return socketRef.current;
};