'use client';

import { useState } from 'react';
import Link from 'next/link';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function GatePassPage() {
  const [lang, setLang] = useState<'bn' | 'en'>('bn');
  const [studentIdCode, setStudentIdCode] = useState('STD-101');
  const [reason, setReason] = useState('Family emergency');
  const [durationHours, setDurationHours] = useState(4);
  const [requests, setRequests] = useState<any[]>([]);

  async function submitLeave(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch(`${API}/api/v1/gatepass/leave-request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ studentIdCode, reason, durationHours }),
    });
    const data = await res.json();
    if (data.leaveRequest) {
      setRequests((prev) => [data.leaveRequest, ...prev]);
    }
  }

  async function approveLeave(id: string) {
    const res = await fetch(`${API}/api/v1/gatepass/leave-request/${id}/approve`, { method: 'POST' });
    const data = await res.json();
    if (data.leaveRequest) {
      setRequests((prev) => prev.map((r) => (r.id === id ? data.leaveRequest : r)));
    }
  }

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between border-b pb-4">
        <div>
          <h1 className="text-xl font-bold">
            {lang === 'bn' ? 'ছুটির আবেদন ও অটো গেট পাস (অ্যাক্টিভ QR)' : 'Leave Request & Auto Gate Pass (Active QR)'}
          </h1>
          <Link href="/dashboard" className="text-xs text-indigo-600 underline">
            {lang === 'bn' ? '← ড্যাশবোর্ডে ফিরুন' : '← Back to Dashboard'}
          </Link>
        </div>
        <button onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')} className="px-3 py-1.5 text-xs font-semibold border rounded-lg bg-white">
          {lang === 'bn' ? 'English' : 'বাংলা'}
        </button>
      </div>

      <form onSubmit={submitLeave} className="bg-white p-4 rounded-xl border grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
        <div>
          <label className="block text-xs mb-1">Student ID</label>
          <input value={studentIdCode} onChange={(e) => setStudentIdCode(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs mb-1">{lang === 'bn' ? 'কারণ' : 'Reason'}</label>
          <input value={reason} onChange={(e) => setReason(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs mb-1">{lang === 'bn' ? 'সময় (ঘণ্টা)' : 'Duration (Hours)'}</label>
          <input type="number" value={durationHours} onChange={(e) => setDurationHours(Number(e.target.value))} className="w-full border rounded-lg px-3 py-2 text-sm" />
        </div>
        <button type="submit" className="sm:col-span-3 px-4 py-2 bg-indigo-600 text-white text-xs rounded-lg w-fit">
          {lang === 'bn' ? 'ছুটির আবেদন জমা দিন' : 'Submit Leave Request'}
        </button>
      </form>

      <div className="space-y-3">
        {requests.map((r) => (
          <div key={r.id} className="bg-white p-4 rounded-xl border flex items-center justify-between gap-4">
            <div className="text-xs space-y-1">
              <div className="font-bold text-sm">{r.studentIdCode} — {r.durationHours}h (Threshold: {r.thresholdHours}h)</div>
              <div>Reason: {r.reason}</div>
              <div>Status: <span className="font-semibold">{r.status}</span> | Gate Pass Ready: <b>{r.gatePassReady ? 'YES' : 'NO'}</b></div>
              {!r.gatePassReady && (
                <button onClick={() => approveLeave(r.id)} className="mt-2 px-3 py-1.5 bg-emerald-600 text-white rounded-lg">
                  {lang === 'bn' ? 'অ্যাডমিন/টিচার অ্যাপ্রুভ করুন' : 'Approve & Generate Gate Pass'}
                </button>
              )}
            </div>
            {r.qrCodeDataURI && (
              <img src={r.qrCodeDataURI} alt="Gate Pass QR" className="w-24 h-24 border rounded-lg" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
