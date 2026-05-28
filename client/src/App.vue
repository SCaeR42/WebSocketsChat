<script setup lang="ts">
import { socket } from './services/socket.ts';
import { ref, onMounted, onBeforeUnmount } from 'vue';


const response = ref<string>('');
const message = ref<string>('');
const userName = ref<string>('');
const chat = ref<string[]>([]);

// const sendMessage = () => {
//   socket.emit('chat message', 'Привет всем!');
// };

const send = () => {
  if (message.value.trim() === '') return;
  socket.emit('chat message', `${userName.value}: ${message.value}`);
  message.value = '';
}

onMounted(() => {
  
  userName.value = prompt('Введите ваше имя:') || 'Аноним';

  socket.on('chat message', (msg: string) => {
    chat.value.push(msg);

  })
});

onBeforeUnmount(() => {
  socket.off('chat message');
});

</script>

<template>
  <div class="app">
    <h2>WebSocket Chat online</h2>
    <ul>
      <li v-for="item in chat">{{item}}</li>
    </ul>
    <input placeholder="Введите сообщение" type="text" name="message" id="input-message" @keydown.enter="send" v-model="message">

    <button @click="send">Отправить</button>
    <div class="app-ansver">Сообщение от сервера: {{ response }}</div>
  </div>
</template>
