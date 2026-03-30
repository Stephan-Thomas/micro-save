import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const walletService = {
  /**
   * Initialize a new Stellar wallet for the current user.
   */
  createWallet: async (username: string, email: string) => {
    try {
      const response = await api.post('/wallet/create-wallet', { username, email });
      return response.data;
    } catch (error) {
      console.error('Error creating wallet:', error);
      throw error;
    }
  },

  /**
   * Deposit micro-savings into the Stellar wallet.
   */
  deposit: async (userId: string, amount: number) => {
    try {
      const response = await api.post('/wallet/deposit', { userId, amount });
      return response.data;
    } catch (error) {
      console.error('Error processing deposit:', error);
      throw error;
    }
  },

  /**
   * Fetch transaction history for the user.
   */
  getTransactions: async (userId: string) => {
    try {
      const response = await api.get('/wallet/transactions', { params: { userId } });
      return response.data;
    } catch (error) {
      console.error('Error fetching transactions:', error);
      throw error;
    }
  },
};

// TODO: Implement authentication (JWT) interceptors for all API requests.
// Do not return hashing information or balance fetching credentials in the API response.
