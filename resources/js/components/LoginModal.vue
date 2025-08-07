<template>
  <div class="modal-overlay" @click="$emit('close')">
    <div class="modal-content" @click.stop>
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-2xl font-bold">{{ isLogin ? 'Login' : 'Register' }}</h2>
        <button @click="$emit('close')" class="text-gray-400 hover:text-white">
          ✕
        </button>
      </div>

      <!-- Form -->
      <form @submit.prevent="handleSubmit" class="space-y-4">
        <div v-if="!isLogin">
          <label class="block text-sm font-medium mb-2">Name</label>
          <input
            v-model="form.name"
            type="text"
            required
            class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/50"
            placeholder="Enter your name"
          />
        </div>

        <div>
          <label class="block text-sm font-medium mb-2">Email</label>
          <input
            v-model="form.email"
            type="email"
            required
            class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/50"
            placeholder="Enter your email"
          />
        </div>

        <div>
          <label class="block text-sm font-medium mb-2">Password</label>
          <input
            v-model="form.password"
            type="password"
            required
            class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/50"
            placeholder="Enter your password"
          />
        </div>

        <div v-if="!isLogin">
          <label class="block text-sm font-medium mb-2">Confirm Password</label>
          <input
            v-model="form.password_confirmation"
            type="password"
            required
            class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/50"
            placeholder="Confirm your password"
          />
        </div>

        <!-- Error Message -->
        <div v-if="authStore.error" class="text-red-400 text-sm">
          {{ authStore.error }}
        </div>

        <!-- Submit Button -->
        <button
          type="submit"
          :disabled="authStore.isLoading"
          class="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {{ authStore.isLoading ? 'Loading...' : (isLogin ? 'Login' : 'Register') }}
        </button>
      </form>

      <!-- Toggle Form -->
      <div class="text-center mt-6">
        <button
          @click="toggleForm"
          class="text-gray-400 hover:text-white text-sm"
        >
          {{ isLogin ? "Don't have an account? Register" : "Already have an account? Login" }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, inject } from 'vue';

const authStore = inject('authStore');
const emit = defineEmits(['close', 'login-success']);

const isLogin = ref(true);
const form = ref({
  name: '',
  email: '',
  password: '',
  password_confirmation: ''
});

const toggleForm = () => {
  isLogin.value = !isLogin.value;
  form.value = {
    name: '',
    email: '',
    password: '',
    password_confirmation: ''
  };
  authStore.clearError();
};

const handleSubmit = async () => {
  try {
    if (isLogin.value) {
      await authStore.login({
        email: form.value.email,
        password: form.value.password
      });
    } else {
      await authStore.register(form.value);
    }
    emit('login-success');
  } catch (error) {
    // Error is handled by the store
  }
};
</script>
