'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function ProfilePage() {
  const [lang, setLang] = useState<'bn' | 'en'>('bn');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [bio, setBio] = useState('');
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    fetch(`${API}/api/v1/profile/me`)
      .then((r) => r.json())
      .then((d) => {
        if (d.profile) {
          setFullName(d.profile.fullName || 'Abdullah Al Mamun');
          setPhone(d.profile.phone || '');
          setEmail(d.profile.email || '');
          setAddress(d.profile.address || '');
          setBio(d.profile.bio || '');
        }
      });
  }, []);

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch(`${API}/api/v1/profile/me`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName, phone, email, address, bio, preferredLocale: lang }),
    });
    const data = await res.json();
    if (data.success) {
      setSavedMsg(lang === 'bn' ? 'প্রোফাইল আপডেট হয়েছে!' : 'Profile updated!');
    }
  }

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between border-b pb-4">
        <div>
          <h1 className="text-xl font-bold">{lang === 'bn' ? 'ফুল প্রোফাইল ও অ্যাকাউন্ট' : 'Full Profile & Account'}</h1>
          <Link href="/dashboard" className="text-xs text-indigo-600 underline">
            {lang === 'bn' ? '← ড্যাশবোর্ডে ফিরুন' : '← Back to Dashboard'}
          </Link>
        </div>
        <button onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')} className="px-3 py-1.5 text-xs font-semibold border rounded-lg bg-white">
          {lang === 'bn' ? 'English' : 'বাংলা'}
        </button>
      </div>

      <form onSubmit={saveProfile} className="bg-white p-5 rounded-xl border space-y-3">
        <div>
          <label className="block text-xs font-medium mb-1">Full Name</label>
          <input value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Phone</label>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Address</label>
          <input value={address} onChange={(e) => setAddress(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Bio</label>
          <textarea value={bio} onChange={(e) => setBio(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" rows={3} />
        </div>
        <div className="flex items-center gap-3">
          <button type="submit" className="px-4 py-2 bg-indigo-600 text-white text-xs rounded-lg">
            {lang === 'bn' ? 'তথ্য আপডেট করুন' : 'Update Profile'}
          </button>
          {savedMsg && <span className="text-xs text-emerald-600 font-semibold">{savedMsg}</span>}
        </div>
      </form>
    </div>
  );
}
