import { io } from "socket.io-client";

// Подключаемся к серверу
export const socket = io('http://localhost:3001');