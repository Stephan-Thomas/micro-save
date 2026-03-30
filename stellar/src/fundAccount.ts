import axios from 'axios';

/**
 * Funds a given Stellar account using Friendbot (Testnet only).
 * 
 * @param publicKey The public key of the account to fund.
 */
export async function fundAccount(publicKey: string) {
  try {
    const friendbotUrl = process.env.FRIENDBOT_URL || 'https://friendbot.stellar.org';
    const response = await axios.get(`${friendbotUrl}?addr=${publicKey}`);
    
    // Check if account funding was successful.
    if (response.status === 200) {
      console.log(`Successfully funded account ${publicKey}`);
      return { success: true };
    } else {
      throw new Error(`Failed to fund account. Status: ${response.status}`);
    }
  } catch (error) {
    console.error('Error funding account:', error);
    // TODO: Implement proper error handling for production (e.g., fallback for local Horizon instance or re-trying).
    throw new Error('Failed to fund account');
  }
}
