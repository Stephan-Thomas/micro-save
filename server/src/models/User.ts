import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  username: string;
  email: string;
  stellarPublicKey: string;
  stellarSecretHash: string; // Hashed secret for security? Or store elsewhere?
  balance: number;
}

const UserSchema: Schema = new Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  stellarPublicKey: { type: String, required: true },
  stellarSecretHash: { type: String, required: true },
  balance: { type: Number, default: 0 },
});

export default mongoose.model<IUser>('User', UserSchema);

// TODO: Implement encryption for Stellar secrets before saving them.
// Do not return hashing information or encryption details in the API response.
