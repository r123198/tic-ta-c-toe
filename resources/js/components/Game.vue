<template>
  <div class="max-w-2xl mx-auto">
    <!-- Game Status -->
    <div class="text-center mb-8">
      <h2 class="text-3xl font-bold mb-4">Tic Tac Toe</h2>
      <div class="text-lg mb-2">
        <span v-if="!gameOver">
          Current Player: <span class="font-bold">{{ currentPlayer }}</span>
        </span>
        <span v-else class="font-bold">
          {{ gameResult }}
        </span>
      </div>
      <div v-if="!authStore.isAuthenticated" class="text-sm text-gray-400">
        Guest games played: {{ gameStore.getGuestGameCount() }}/5
      </div>
    </div>

    <!-- Game Board -->
    <div class="grid grid-cols-3 gap-2 max-w-xs mx-auto mb-8">
      <div
        v-for="(cell, index) in board"
        :key="index"
        @click="makeMove(index)"
        class="game-cell"
        :class="{ 
          'winning': winningCells.includes(index),
          'cursor-not-allowed': gameOver || cell !== null
        }"
      >
        <span v-if="cell" class="animate-bounce-in">{{ cell }}</span>
      </div>
    </div>

    <!-- Game Controls -->
    <div class="text-center space-y-4">
      <button 
        @click="resetGame" 
        class="btn-primary"
        :disabled="!gameOver && moves.length === 0"
      >
        {{ gameOver ? 'New Game' : 'Reset' }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, inject, onMounted, watch } from 'vue';
import { gsap } from 'gsap';

const authStore = inject('authStore');
const gameStore = inject('gameStore');

// Game state
const board = ref(Array(9).fill(null));
const currentPlayer = ref('X');
const gameOver = ref(false);
const gameResult = ref('');
const winningCells = ref([]);
const moves = ref([]);

// Computed properties
const isBoardFull = computed(() => board.value.every(cell => cell !== null));

// Win combinations
const winCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
  [0, 4, 8], [2, 4, 6] // Diagonals
];

// Methods
const makeMove = (index) => {
  if (gameOver.value || board.value[index] !== null) return;
  
  // Check if guest can still play
  if (!authStore.isAuthenticated && !gameStore.canPlayAsGuest()) {
    return;
  }

  // Make the move
  board.value[index] = currentPlayer.value;
  moves.value.push({ player: currentPlayer.value, position: index });

  // Check for win
  if (checkWin(currentPlayer.value)) {
    endGame('win', currentPlayer.value);
    return;
  }

  // Check for draw
  if (isBoardFull.value) {
    endGame('draw');
    return;
  }

  // Switch player
  currentPlayer.value = currentPlayer.value === 'X' ? 'O' : 'X';
};

const checkWin = (player) => {
  return winCombinations.some(combination => {
    const [a, b, c] = combination;
    if (board.value[a] === player && 
        board.value[b] === player && 
        board.value[c] === player) {
      winningCells.value = combination;
      return true;
    }
    return false;
  });
};

const endGame = async (result, winner = null) => {
  gameOver.value = true;
  
  if (result === 'win') {
    gameResult.value = `Player ${winner} wins!`;
  } else {
    gameResult.value = "It's a draw!";
  }

  // Save game if authenticated
  if (authStore.isAuthenticated) {
    try {
      await gameStore.saveGame({
        moves: moves.value,
        outcome: result === 'win' ? 'win' : 'draw',
        winner: winner
      });
    } catch (error) {
      console.error('Failed to save game:', error);
    }
  } else {
    // Increment guest game count
    gameStore.incrementGuestGameCount();
  }
};

const resetGame = () => {
  board.value = Array(9).fill(null);
  currentPlayer.value = 'X';
  gameOver.value = false;
  gameResult.value = '';
  winningCells.value = [];
  moves.value = [];
};
</script>
