import { Server } from "socket.io";

const io = new Server(3001, {
    cors: {
        origin: '*', // Любые подключения
    }
});

io.on("connection", (socket) => {
    console.log('Пользователь подключился!');
    
    socket.on('disconnect', () => {
        console.log('Пользователь отключился');
    });
    

    // // Слушаем событие 'chat message' от клиента
    socket.on('chat message', (msg) => {
        
        // console.log('Пользователь отправил сообщение: ' + msg);
    
        // Отправляем это сообщение ВСЕМ подключенным пользователям
        io.emit('chat message', msg);
    });
});

io.listen(3000);




