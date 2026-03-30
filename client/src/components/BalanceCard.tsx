import React from 'react';

interface BalanceCardProps {
  balance: number;
  currency?: string;
}

export const BalanceCard: React.FC<BalanceCardProps> = ({ balance, currency = 'XLM' }) => {
  return (
    <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-2xl transition-transform hover:scale-105 active:scale-95 duration-300">
      <p className="text-sm font-medium opacity-80 mb-2 uppercase tracking-widest">Available Savings</p>
      <div className="flex items-baseline gap-2">
        <h2 className="text-5xl font-extrabold tracking-tight">
          {balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </h2>
        <span className="text-xl font-semibold opacity-90">{currency}</span>
      </div>
      <div className="mt-8 flex justify-between items-center bg-white/10 rounded-2xl p-4 backdrop-blur-md">
        <div className="flex -space-x-2">
          {/* Mock avatars for connected accounts */}
          <div className="h-8 w-8 rounded-full border-2 border-indigo-700 bg-gray-200" />
          <div className="h-8 w-8 rounded-full border-2 border-indigo-700 bg-gray-300" />
        </div>
        <p className="text-xs font-semibold uppercase opacity-80">Stellar Wallet Connected</p>
      </div>
    </div>
  );
};

// TODO: Integrate actual Stellar account balance fetching logic here.
// Do not return hashing information or balance fetching credentials in the API response.
