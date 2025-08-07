<template>
  <div id="app" class="min-h-screen bg-black text-white">
    <!-- Navigation -->
    <nav class="border-b border-white/20 p-4">
      <div class="max-w-4xl mx-auto flex justify-between items-center">
        <h1 class="text-2xl font-bold">Tic Tac Toe</h1>
        <div class="flex items-center space-x-4">
          <router-link 
            to="/" 
            class="hover:text-gray-300 transition-colors"
            :class="{ 'text-white': $route.path === '/' }"
          >
            Game
          </router-link>
          <router-link 
            to="/history" 
            class="hover:text-gray-300 transition-colors"
            :class="{ 'text-white': $route.path === '/history' }"
            v-if="authStore.isAuthenticated"
          >
            History
          </router-link>
          <button 
            v-if="authStore.isAuthenticated"
            @click="logout" 
            class="btn-secondary text-sm"
          >
            Logout
          </button>
          <button 
            v-else
            @click="showLoginModal = true" 
            class="btn-secondary text-sm"
          >
            Login
          </button>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="max-w-4xl mx-auto p-4">
      <router-view />
    </main>

    <!-- Login Modal -->
    <LoginModal 
      v-if="showLoginModal" 
      @close="showLoginModal = false"
      @login-success="onLoginSuccess"
    />
  </div>
</template>

<script setup>
import { ref, inject, onMounted } from 'vue';
import LoginModal from './components/LoginModal.vue';
import axios from 'axios';

const authStore = inject('authStore');
const showLoginModal = ref(false);

const logout = async () => {
  try {
    await authStore.logout();
  } catch (error) {
    console.error('Logout failed:', error);
  }
};

const onLoginSuccess = () => {
  showLoginModal.value = false;
};

onMounted(async () => {
  // Check if user is already authenticated
  await authStore.checkAuth();
});
</script>
