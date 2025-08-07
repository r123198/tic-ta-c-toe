import { ref, readonly } from 'vue';
import axios from 'axios';

export function createGameStore() {
  const games = ref([]);
  const isLoading = ref(false);
  const error = ref(null);

  const GUEST_GAMES_KEY = 'tic_tac_toe_guest_games';
  const MAX_GUEST_GAMES = 5;

  const getGuestGameCount = () => {
    return parseInt(localStorage.getItem(GUEST_GAMES_KEY) || '0');
  };

  const incrementGuestGameCount = () => {
    const current = getGuestGameCount();
    localStorage.setItem(GUEST_GAMES_KEY, (current + 1).toString());
    return current + 1;
  };

  const canPlayAsGuest = () => {
    return getGuestGameCount() < MAX_GUEST_GAMES;
  };

  const saveGame = async (gameData) => {
    isLoading.value = true;
    error.value = null;
    
    try {
      const response = await axios.post('/games', gameData);
      games.value.unshift(response.data);
      return response.data;
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to save game';
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  const loadGames = async () => {
    isLoading.value = true;
    error.value = null;
    
    try {
      const response = await axios.get('/games');
      games.value = response.data;
      return response.data;
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to load games';
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  const clearError = () => {
    error.value = null;
  };

  return {
    games: readonly(games),
    isLoading: readonly(isLoading),
    error: readonly(error),
    getGuestGameCount,
    incrementGuestGameCount,
    canPlayAsGuest,
    saveGame,
    loadGames,
    clearError,
  };
}
