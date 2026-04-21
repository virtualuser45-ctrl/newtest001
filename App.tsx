import React, { useState, useMemo } from 'react';
import { PlusCircle, Trash2, TrendingUp, TrendingDown, Wallet } from 'lucide-react';

type Transaction = {
  id: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  date: string;
};

export default function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'income' | 'expense'>('income');

  const addTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !amount) return;
    const newTx: Transaction = {
      id: Date.now().toString(),
      description,
      amount: parseFloat(amount),
      type,
      date: new Date().toLocaleDateString(),
    };
    setTransactions([newTx, ...transactions]);
    setDescription('');
    setAmount('');
  };

  const balance = useMemo(() => {
    return transactions.reduce((acc, curr) => 
      curr.type === 'income' ? acc + curr.amount : acc - curr.amount, 0
    );
  }, [transactions]);

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 flex items-center gap-2 text-gray-800">
          <Wallet /> Cash Book
        </h1>
        
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-xl font-semibold mb-2">Current Balance</h2>
          <p className={`text-4xl font-bold ${balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            ${balance.toFixed(2)}
          </p>
        </div>

        <form onSubmit={addTransaction} className="bg-white p-6 rounded-lg shadow-md mb-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="col-span-2">
            <label className="block text-sm font-medium">Description</label>
            <input className="w-full border rounded p-2" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="e.g. Sales, Rent" />
          </div>
          <div>
            <label className="block text-sm font-medium">Amount</label>
            <input type="number" className="w-full border rounded p-2" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </div>
          <div className="flex flex-col gap-1">
            <select className="border rounded p-2" value={type} onChange={(e) => setType(e.target.value as any)}>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
          <button className="bg-blue-600 text-white py-2 rounded flex items-center justify-center gap-2 hover:bg-blue-700">
            <PlusCircle size={20} /> Add
          </button>
        </form>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {transactions.map(tx => (
            <div key={tx.id} className="flex items-center justify-between p-4 border-b last:border-0">
              <div className="flex items-center gap-4">
                {tx.type === 'income' ? <TrendingUp className="text-green-500" /> : <TrendingDown className="text-red-500" />}
                <div>
                  <p className="font-medium">{tx.description}</p>
                  <p className="text-xs text-gray-500">{tx.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className={`font-bold ${tx.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                  {tx.type === 'income' ? '+' : '-'}${tx.amount.toFixed(2)}
                </span>
                <button onClick={() => setTransactions(transactions.filter(t => t.id !== tx.id))} className="text-gray-400 hover:text-red-600">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
          {transactions.length === 0 && <p className="p-6 text-center text-gray-500">No transactions yet.</p>}
        </div>
      </div>
    </div>
  );
}