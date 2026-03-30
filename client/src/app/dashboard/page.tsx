'use client';

import React from 'react';
import { BalanceCard } from '../../components/BalanceCard';
import { TransactionList } from '../../components/TransactionList';

export default function DashboardPage() {
  const [balance, setBalance] = React.useState(1240.50);
  const [transactions, setTransactions] = React.useState([
    { id: '1', type: 'deposit' as 'deposit', amount: 50.00, date: 'Mar 28, 2026', status: 'completed' as 'completed' },
    { id: '2', type: 'withdrawal' as 'withdrawal', amount: 20.00, date: 'Mar 25, 2026', status: 'completed' as 'completed' },
    { id: '3', type: 'deposit' as 'deposit', amount: 15.25, date: 'Mar 22, 2026', status: 'pending' as 'pending' },
  ]);

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-black p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-black tracking-tight text-gray-900 dark:text-white">Dashboard</h1>
            <p className="text-gray-500 dark:text-gray-400 font-medium">Welcome back, Stephan!</p>
          </div>
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-2xl shadow-lg transition-all hover:scale-105 active:scale-95 shadow-indigo-500/30">
            Deposit
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <BalanceCard balance={balance} />
          <div className="bg-white dark:bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col justify-center items-center text-center">
            <h3 className="text-2xl font-bold mb-4 dark:text-white">Savings Goal</h3>
            <div className="relative h-3 w-full bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden mb-4">
              <div className="absolute left-0 top-0 h-full bg-indigo-500 rounded-full" style={{ width: '65%' }} />
            </div>
            <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">65% of your 2,000 XLM goal achieved!</p>
          </div>
        </div>

        <TransactionList transactions={transactions} />
      </div>
    </main>
  );
}

// TODO: Implement actual data fetching from the backend API.
// Do not return hashing information or caching keys in the API response.
