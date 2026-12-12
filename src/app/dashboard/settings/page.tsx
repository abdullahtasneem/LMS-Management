'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function SettingsControlCenterPage() {
  const [lang, setLang] = useState<'bn' | 'en'>('bn');
  const [instituteType, setInstituteType] = useState('QAWMI_MADRASA');
  const [calendarType, setCalendarType] = useState('HIJRI');
  const [entryTime, setEntryTime] = useState('08:00');
  const [lateTime, setLateTime] = useState('08:15');
  const [leaveAutoApproveHours, setLeaveAutoApproveHours] = useState(6);
  const [billingStartPolicy, setBillingStartPolicy] = useState('ADMISSION_MONTH');
  const [allowedMenus, setAllowedMenus] = useState<any>(null);
  const [statusMsg, setStatusMsg] = useState('');

  async function loadPolicy(type = instituteType) {
    const res = await fetch(`${API}/api/v1/policies?instituteType=${type}`);
    const data = await res.json();
    if (data.policy) {
      setCalendarType(data.policy.calendarType);
      setEntryTime(data.policy.entryTime);
      setLateTime(data.policy.lateTime);
      setLeaveAutoApproveHours(data.policy.leaveAutoApproveHours);
      setBillingStartPolicy(data.policy.billingStartPolicy);
    }
    setAllowedMenus(data.allowedMenus || null);
  }

  useEffect(() => {
    loadPolicy();
  }, []);

  async function savePolicy(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch(`${API}/api/v1/policies`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        instituteType,
        calendarType,
        entryTime,
        lateTime,
        leaveAutoApproveHours,
        billingStartPolicy,
        asSuperAdmin: true,
      }),
    });
    const data = await res.json();
    setAllowedMenus(data.allowedMenus || null);
    setStatusMsg(lang === 'bn' ? 'পলিসি সফলভাবে সেভ হয়েছে!' : 'Policies saved successfully!');
  }

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between border-b pb-4">
        <div>
          <h1 className="text-xl font-bold">
            {lang === 'bn' ? 'কন্ট্রোল সেন্টার ও ডায়নামিক পলিসি' : 'Control Center & Dynamic Policies'}
          </h1>
          <Link href="/dashboard" className="text-xs text-indigo-600 underline">
            {lang === 'bn' ? '← ড্যাশবোর্ডে ফিরুন' : '← Back to Dashboard'}
          </Link>
        </div>
        <button onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')} className="px-3 py-1.5 text-xs font-semibold border rounded-lg bg-white">
          {lang === 'bn' ? 'English' : 'বাংলা'}
        </button>
      </div>

      <form onSubmit={savePolicy} className="bg-white p-5 rounded-xl border grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium mb-1">Institute Type (Menu Filter)</label>
          <select
            value={instituteType}
            onChange={(e) => {
              setInstituteType(e.target.value);
              loadPolicy(e.target.value);
            }}
            className="w-full border rounded-lg px-3 py-2 text-sm"
          >
            <option value="QAWMI_MADRASA">Qawmi Madrasa</option>
            <option value="ALIA_MADRASA">Alia Madrasa</option>
            <option value="SCHOOL">School</option>
            <option value="COLLEGE">College</option>
            <option value="UNIVERSITY">University</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Academic Year Calendar</label>
          <select value={calendarType} onChange={(e) => setCalendarType(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm">
            <option value="HIJRI">Arabic / Hijri</option>
            <option value="BANGLA">Bangla</option>
            <option value="ENGLISH">English</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Dynamic Entry Time</label>
          <input type="time" value={entryTime} onChange={(e) => setEntryTime(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Dynamic Late Time</label>
          <input type="time" value={lateTime} onChange={(e) => setLateTime(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Leave Auto-GatePass Threshold (Hours)</label>
          <input type="number" value={leaveAutoApproveHours} onChange={(e) => setLeaveAutoApproveHours(Number(e.target.value))} className="w-full border rounded-lg px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Billing Start Policy (SuperAdmin)</label>
          <select value={billingStartPolicy} onChange={(e) => setBillingStartPolicy(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm">
            <option value="ADMISSION_MONTH">From Admission Month</option>
            <option value="YEAR_START">From Year Start</option>
          </select>
        </div>
        <div className="sm:col-span-2 flex items-center gap-3">
          <button type="submit" className="px-4 py-2 bg-indigo-600 text-white text-xs rounded-lg">
            {lang === 'bn' ? 'পলিসি সেভ করুন' : 'Save Policies'}
          </button>
          {statusMsg && <span className="text-xs text-emerald-600 font-semibold">{statusMsg}</span>}
        </div>
      </form>

      {allowedMenus && (
        <div className="bg-white p-4 rounded-xl border text-xs">
          <h2 className="font-semibold text-sm mb-2">{lang === 'bn' ? 'ইনস্টিটিউট অনুযায়ী অনুমোদিত মেনু' : 'Filtered Allowed Menus'}</h2>
          <pre className="bg-slate-50 p-3 rounded border">{JSON.stringify(allowedMenus, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
