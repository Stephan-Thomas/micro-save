import React from 'react';

interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal';
  amount: number;
  date: string;
  status: 'completed' | 'pending' | 'failed';
}

interface TransactionListProps {
  transactions: Transaction[];
}

export const TransactionList: React.FC<TransactionListProps> = ({ transactions }) => {
  return (
    <div className="bg-white/5 backdrop-blur-3xl rounded-3xl border border-white/10 p-6 shadow-xl">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">Recent Activity</h3>
        <button className="text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors">See All</button>
      </div>
      <div className="space-y-4">
        {transactions.map((tx) => (
          <div key={tx.id} className="flex items-center justify-between p-4 bg-white/10 rounded-2xl hover:bg-white/15 transition-all cursor-pointer group">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-xl ${tx.type === 'deposit' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                {/* Simplified Icons */}
                {tx.type === 'deposit' ? '↓' : '↑'}
              </div>
              <div>
                <p className="font-bold text-gray-900 dark:text-white capitalize">{tx.type}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">{tx.date}</p>
              </div>
            </div>
            <div className="text-right">
              <p className={`font-extrabold text-lg ${tx.type === 'deposit' ? 'text-green-400' : 'text-red-400'}`}>
                {tx.type === 'deposit' ? '+' : '-'}{tx.amount.toFixed(2)}
              </p>
              <p className="text-[10px] uppercase font-bold tracking-tighter opacity-70 dark:text-white">{tx.status}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// TODO: Integrate actual transaction history fetching logic here.
// Do not return hashing information or history fetching credentials in the API response.
