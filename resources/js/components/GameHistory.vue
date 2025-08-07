<template>
  <div class="max-w-4xl mx-auto">
    <h2 class="text-3xl font-bold mb-8 text-center">Game History</h2>
    
    <div v-if="gameStore.isLoading" class="text-center py-8">
      <div class="text-gray-400">Loading games...</div>
    </div>
    
    <div v-else-if="gameStore.games.length === 0" class="text-center py-8">
      <div class="text-gray-400">No games played yet.</div>
      <router-link to="/" class="btn-primary mt-4 inline-block">
        Play Your First Game
      </router-link>
    </div>
    
    <div v-else class="space-y-4">
      <div 
        v-for="game in gameStore.games" 
        :key="game.id"
        class="bg-white/5 border border-white/10 rounded-lg p-6 hover:bg-white/10 transition-colors"
      >
        <div class="flex justify-between items-start mb-4">
          <div>
            <h3 class="text-lg font-semibold capitalize">{{ game.outcome }}</h3>
            <p class="text-sm text-gray-400">
              {{ new Date(game.created_at).toLocaleDateString() }} at {{ new Date(game.created_at).toLocaleTimeString() }}
            </p>
          </div>
          <div class="text-right">
            <span 
              v-if="game.winner"
              class="inline-block px-3 py-1 rounded-full text-sm font-medium"
              :class="{
                'bg-green-500/20 text-green-400': game.winner === 'X',
                'bg-blue-500/20 text-blue-400': game.winner === 'O'
              }"
            >
              Winner: {{ game.winner }}
            </span>
            <span v-else class="text-gray-400 text-sm">Draw</span>
          </div>
        </div>
        
        <!-- Game Board Preview -->
        <div class="grid grid-cols-3 gap-1 max-w-48 mx-auto">
          <div 
            v-for="(move, index) in getGameBoard(game.moves)" 
            :key="index"
            class="w-12 h-12 border border-white/20 flex items-center justify-center text-sm font-bold"
          >
            {{ move || '' }}
          </div>
        </div>
        
        <div class="mt-4 text-sm text-gray-400">
          {{ game.moves.length }} moves played
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { inject, onMounted } from 'vue';

const gameStore = inject('gameStore');

const getGameBoard = (moves) => {
  const board = Array(9).fill(null);
  moves.forEach(move => {
    board[move.position] = move.player;
  });
  return board;
};

onMounted(async () => {
  try {
    await gameStore.loadGames();
  } catch (error) {
    console.error('Failed to load games:', error);
  }
});
</script>
