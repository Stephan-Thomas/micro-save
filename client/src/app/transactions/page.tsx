'use client';

import React from 'react';
import { TransactionList } from '../../components/TransactionList';

export default function TransactionsPage() {
  const [transactions, setTransactions] = React.useState([
    { id: '1', type: 'deposit' as 'deposit', amount: 50.00, date: 'Mar 28, 2026', status: 'completed' as 'completed' },
    { id: '2', type: 'withdrawal' as 'withdrawal', amount: 20.00, date: 'Mar 25, 2026', status: 'completed' as 'completed' },
    { id: '3', type: 'deposit' as 'deposit', amount: 15.25, date: 'Mar 22, 2026', status: 'pending' as 'pending' },
    { id: '4', type: 'deposit' as 'deposit', amount: 100.00, date: 'Mar 15, 2026', status: 'completed' as 'completed' },
    { id: '5', type: 'withdrawal' as 'withdrawal', amount: 50.00, date: 'Mar 10, 2026', status: 'completed' as 'completed' },
  ]);

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-black p-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12">
            <h1 className="text-4xl font-black tracking-tight text-gray-900 dark:text-white">Transactions</h1>
            <p className="text-gray-500 dark:text-gray-400 font-medium">Full history of your micro-savings</p>
        </header>

        <section className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 rounded-3xl p-8 shadow-xl">
           <div className="flex justify-between items-center mb-8">
              <input 
                type="text" 
                placeholder="Search transactions..." 
                className="bg-zinc-100 dark:bg-white/5 border-2 border-transparent focus:border-indigo-500 rounded-2xl p-4 w-full max-w-sm outline-none transition-all dark:text-white"
              />
              <div className="flex gap-4">
                 <button className="bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200 dark:hover:bg-white/10 p-4 rounded-2xl transition-all font-bold dark:text-white">Filter</button>
                 <button className="bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200 dark:hover:bg-white/10 p-4 rounded-2xl transition-all font-bold dark:text-white">Export</button>
              </div>
           </div>

           <TransactionList transactions={transactions} />
        </section>
      </div>
    </main>
  );
}

// TODO: Implement advanced filtering and pagination for transaction history.
// Do not return hashing information or caching keys in the API response.
