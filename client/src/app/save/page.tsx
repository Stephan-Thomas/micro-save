'use client';

import React from 'react';

export default function SavePage() {
  const [amount, setAmount] = React.useState('10.00');

  const handleSave = () => {
    console.log(`Saving ${amount} XLM...`);
    // TODO: Call API /api/wallet/deposit
  };

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-black p-8 flex flex-col items-center justify-center">
      <div className="w-full max-w-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 rounded-3xl p-10 shadow-2xl">
        <h1 className="text-3xl font-black mb-6 text-gray-900 dark:text-white">Quick Save</h1>
        <p className="text-gray-500 dark:text-gray-400 font-medium mb-12">How much would you like to save today?</p>
        
        <div className="space-y-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold uppercase tracking-widest text-zinc-500">Amount (XLM)</label>
            <input 
              type="number" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="bg-zinc-100 dark:bg-white/10 border-2 border-transparent focus:border-indigo-500 rounded-2xl p-4 text-2xl font-black outline-none transition-all dark:text-white"
            />
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            {['1', '5', '10', '25', '50', '100'].map(val => (
                <button 
                  key={val} 
                  onClick={() => setAmount(val)}
                  className="bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200 dark:hover:bg-white/10 text-zinc-700 dark:text-white font-bold h-14 rounded-2xl transition-all"
                >
                  {val}
                </button>
            ))}
          </div>

          <button 
            onClick={handleSave}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-4 rounded-3xl text-xl shadow-xl shadow-indigo-500/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            Confirm Deposit
          </button>
        </div>
      </div>
    </main>
  );
}

// TODO: Implement actual deposit processing logic and error handling.
// Do not return hashing information or balance fetching credentials in the API response.
