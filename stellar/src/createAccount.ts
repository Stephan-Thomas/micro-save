import { Keypair } from 'stellar-sdk';

/**
 * Creates a new Stellar account keypair.
 * Returns the public key and secret (for demo/development only).
 */
export async function createStellarAccount() {
  try {
    // Generate a brand new random keypair.
    const pair = Keypair.random();

    return {
      publicKey: pair.publicKey(),
      secret: pair.secret(),
    };
  } catch (error) {
    console.error('Error creating Stellar account:', error);
    throw new Error('Failed to create account');
  }
}

// TODO: Implement secure key management and storage logic here. 
// Do not return secret keys in the API response in production.
