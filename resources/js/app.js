import { createApp } from 'vue';
import { createRouter, createWebHistory } from 'vue-router';
import App from './App.vue';
import Game from './components/Game.vue';
import LoginModal from './components/LoginModal.vue';
import GameHistory from './components/GameHistory.vue';
import { createAuthStore } from './stores/auth';
import { createGameStore } from './stores/game';
import axios from 'axios';

// Configure axios
axios.defaults.baseURL = '/api';
axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';
axios.defaults.withCredentials = true;

// Get CSRF token from meta tag
const token = document.querySelector('meta[name="csrf-token"]').getAttribute('content');
axios.defaults.headers.common['X-CSRF-TOKEN'] = token;

// Create router
const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', component: Game },
        { path: '/history', component: GameHistory },
    ]
});

// Create stores
const authStore = createAuthStore();
const gameStore = createGameStore();

// Create app
const app = createApp(App);

// Provide stores to components
app.provide('authStore', authStore);
app.provide('gameStore', gameStore);

// Use router
app.use(router);

// Mount app
app.mount('#app');
