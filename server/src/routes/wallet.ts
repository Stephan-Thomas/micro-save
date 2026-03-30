import express, { Request, Response } from 'express';
import User from '../models/User';
import Transaction from '../models/Transaction';

const router = express.Router();

/**
 * @route POST /api/wallet/create
 * @desc Initialize a new Stellar wallet for a user
 */
router.post('/create-wallet', async (req: Request, res: Response) => {
  try {
    const { username, email } = req.body;
    
    // TODO: Integrate with /stellar/src/createAccount.ts
    // 1. Generate keypair
    // 2. Fund account via Friendbot (if testnet)
    // 3. Save to database
    
    res.status(201).json({
      message: 'Wallet creation initialized',
      publicKey: 'G... (Placeholder)',
      // Note: Never return the secret key
    });
  } catch (error) {
    console.error('Error creating wallet:', error);
    res.status(500).json({ error: 'Failed to create wallet' });
  }
});

/**
 * @route POST /api/wallet/deposit
 * @desc Process a micro-savings deposit
 */
router.post('/deposit', async (req: Request, res: Response) => {
  try {
    const { userId, amount } = req.body;
    
    // TODO: Integrate with /stellar/src/sendPayment.ts
    // 1. Validate user and balance
    // 2. Trigger Stellar transaction
    // 3. Update local database and transaction history
    
    res.status(200).json({
      message: 'Deposit successful',
      transactionId: 'TX... (Placeholder)',
    });
  } catch (error) {
    console.error('Error processing deposit:', error);
    res.status(500).json({ error: 'Failed to process deposit' });
  }
});

/**
 * @route GET /api/wallet/transactions
 * @desc Fetch transaction history for a user
 */
router.get('/transactions', async (req: Request, res: Response) => {
  try {
    const { userId } = req.query;
    
    // TODO: Fetch from MongoDB and optionally sync with Horizon
    const transactions = await Transaction.find({ user: userId }).sort({ createdAt: -1 });
    
    res.status(200).json(transactions);
  } catch (error) {
    console.error('Error fetching transactions:', error);
    res.status(500).json({ error: 'Failed to fetch transactions' });
  }
});

export default router;
