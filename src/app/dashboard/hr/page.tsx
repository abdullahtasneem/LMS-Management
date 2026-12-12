'use client';

import { useState } from 'react';
import Link from 'next/link';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function HrPayrollPage() {
  const [lang, setLang] = useState<'bn' | 'en'>('bn');
  const [staffId, setStaffId] = useState('STAFF-001');
  const [totalSalary, setTotalSalary] = useState(15000);
  const [paidAmount, setPaidAmount] = useState(5000);
  const [note, setNote] = useState('Partial salary payment');
  const [history, setHistory] = useState<any[]>([]);

  async function submitPayment(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch(`${API}/api/v1/hr/staff/${encodeURIComponent(staffId)}/payments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ totalSalary, paidAmount, note }),
    });
    const data = await res.json();
    setHistory(data.history || []);
  }

  async function loadHistory() {
    const res = await fetch(`${API}/api/v1/hr/staff/${encodeURIComponent(staffId)}/payments`);
    const data = await res.json();
    setHistory(data.history || []);
  }

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between border-b pb-4">
        <div>
          <h1 className="text-xl font-bold">
            {lang === 'bn' ? 'স্টাফ পেমেন্ট সিস্টেম (ফুল / পার্শিয়াল ও হিস্ট্রি)' : 'Staff Payment System (Full / Partial & History)'}
          </h1>
          <Link href="/dashboard" className="text-xs text-indigo-600 underline">
            {lang === 'bn' ? '← ড্যাশবোর্ডে ফিরুন' : '← Back to Dashboard'}
          </Link>
        </div>
        <button onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')} className="px-3 py-1.5 text-xs font-semibold border rounded-lg bg-white">
          {lang === 'bn' ? 'English' : 'বাংলা'}
        </button>
      </div>

      <form onSubmit={submitPayment} className="bg-white p-4 rounded-xl border grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
        <div>
          <label className="block text-xs mb-1">Staff ID</label>
          <input value={staffId} onChange={(e) => setStaffId(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs mb-1">{lang === 'bn' ? 'মোট বেতন' : 'Total Salary'}</label>
          <input type="number" value={totalSalary} onChange={(e) => setTotalSalary(Number(e.target.value))} className="w-full border rounded-lg px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs mb-1">{lang === 'bn' ? 'প্রদানকৃত টাকা' : 'Paid Amount'}</label>
          <input type="number" value={paidAmount} onChange={(e) => setPaidAmount(Number(e.target.value))} className="w-full border rounded-lg px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs mb-1">{lang === 'bn' ? 'নোট' : 'Note'}</label>
          <input value={note} onChange={(e) => setNote(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" />
        </div>
        <div className="sm:col-span-4 flex gap-2">
          <button type="submit" className="px-4 py-2 bg-indigo-600 text-white text-xs rounded-lg">
            {lang === 'bn' ? 'পেমেন্ট সেভ করুন' : 'Record Payment'}
          </button>
          <button type="button" onClick={loadHistory} className="px-4 py-2 bg-slate-800 text-white text-xs rounded-lg">
            {lang === 'bn' ? 'হিস্ট্রি লোড করুন' : 'Load History'}
          </button>
        </div>
      </form>

      {history.length > 0 && (
        <div className="bg-white p-4 rounded-xl border">
          <h2 className="font-semibold text-sm mb-2">{lang === 'bn' ? 'স্থায়ী পেমেন্ট হিস্ট্রি' : 'Persistent Payment History'}</h2>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b">
                <th className="py-2">Date</th>
                <th className="py-2">Paid</th>
                <th className="py-2">Cumulative</th>
                <th className="py-2">Due</th>
                <th className="py-2">Status</th>
                <th className="py-2">Note</th>
              </tr>
            </thead>
            <tbody>
              {history.map((h) => (
                <tr key={h.id} className="border-b">
                  <td className="py-2">{new Date(h.paidAt).toLocaleString()}</td>
                  <td className="py-2">{h.paidAmount}</td>
                  <td className="py-2">{h.cumulativePaid}</td>
                  <td className="py-2">{h.dueAmount}</td>
                  <td className="py-2 font-bold">{h.status}</td>
                  <td className="py-2">{h.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
