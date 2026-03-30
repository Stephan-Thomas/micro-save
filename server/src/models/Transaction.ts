import mongoose, { Schema, Document } from 'mongoose';

export interface ITransaction extends Document {
  user: string; // User ID
  amount: number;
  type: 'deposit' | 'withdrawal';
  stellarTransactionId: string;
  status: 'pending' | 'completed' | 'failed';
  createdAt: Date;
}

const TransactionSchema: Schema = new Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true },
  type: { type: String, enum: ['deposit', 'withdrawal'], required: true },
  stellarTransactionId: { type: String, required: true },
  status: { type: String, enum: ['pending', 'completed', 'failed'], default: 'pending' },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model<ITransaction>('Transaction', TransactionSchema);

// TODO: Implement transaction hashing and auditing logic to verify on-chain data.
// Do not return hashing information or auditing credentials in the API response.
