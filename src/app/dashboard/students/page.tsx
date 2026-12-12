'use client';

import { useState } from 'react';
import Link from 'next/link';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function StudentsPage() {
  const [lang, setLang] = useState<'bn' | 'en'>('bn');
  const [studentId, setStudentId] = useState('STD-101');
  const [fieldKey, setFieldKey] = useState('previousMadrasa');
  const [fieldVal, setFieldVal] = useState('Jamia Islamia');
  const [savedFields, setSavedFields] = useState<Record<string, any> | null>(null);
  const [admissionDate, setAdmissionDate] = useState('2026-07-10');
  const [billingPreview, setBillingPreview] = useState<any>(null);

  async function saveCustomField(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch(`${API}/api/v1/students/${encodeURIComponent(studentId)}/custom-fields`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ [fieldKey]: fieldVal }),
    });
    const data = await res.json();
    setSavedFields(data.customFields || {});
  }

  async function checkBilling() {
    const res = await fetch(`${API}/api/v1/students/billing-preview?admissionDate=${admissionDate}`);
    const data = await res.json();
    setBillingPreview(data);
  }

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between border-b pb-4">
        <div>
          <h1 className="text-xl font-bold">
            {lang === 'bn' ? 'শিক্ষার্থী অ্যাডমিশন এক্সট্রা ফিল্ড ও বিলিং প্রিভিউ' : 'Student Custom Admission Fields & Billing Preview'}
          </h1>
          <Link href="/dashboard" className="text-xs text-indigo-600 underline">
            {lang === 'bn' ? '← ড্যাশবোর্ডে ফিরুন' : '← Back to Dashboard'}
          </Link>
        </div>
        <button onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')} className="px-3 py-1.5 text-xs font-semibold border rounded-lg bg-white">
          {lang === 'bn' ? 'English' : 'বাংলা'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <form onSubmit={saveCustomField} className="bg-white p-4 rounded-xl border space-y-3">
          <h2 className="font-semibold text-sm">{lang === 'bn' ? 'অ্যাডমিশন এক্সট্রা ফিল্ড যোগ করুন' : 'Add Custom Admission Field'}</h2>
          <input value={studentId} onChange={(e) => setStudentId(e.target.value)} placeholder="Student ID" className="w-full border rounded-lg px-3 py-2 text-sm" />
          <input value={fieldKey} onChange={(e) => setFieldKey(e.target.value)} placeholder="Field Name" className="w-full border rounded-lg px-3 py-2 text-sm" />
          <input value={fieldVal} onChange={(e) => setFieldVal(e.target.value)} placeholder="Field Value" className="w-full border rounded-lg px-3 py-2 text-sm" />
          <button type="submit" className="px-4 py-2 bg-indigo-600 text-white text-xs rounded-lg">
            {lang === 'bn' ? 'সেভ করুন' : 'Save Custom Field'}
          </button>
          {savedFields && (
            <pre className="text-xs bg-slate-50 p-2 rounded border overflow-auto">{JSON.stringify(savedFields, null, 2)}</pre>
          )}
        </form>

        <div className="bg-white p-4 rounded-xl border space-y-3">
          <h2 className="font-semibold text-sm">{lang === 'bn' ? 'ভর্তির মাস অনুযায়ী বিলিং হিসাব' : 'Admission-Month Billing Preview'}</h2>
          <input type="date" value={admissionDate} onChange={(e) => setAdmissionDate(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" />
          <button onClick={checkBilling} className="px-4 py-2 bg-slate-800 text-white text-xs rounded-lg">
            {lang === 'bn' ? 'হিসাব দেখুন' : 'Preview Billable Months'}
          </button>
          {billingPreview && (
            <div className="text-xs bg-slate-50 p-3 rounded border space-y-1">
              <div>Policy: <b>{billingPreview.billingStartPolicy}</b></div>
              <div>Start Month: <b>{billingPreview.startMonth}</b></div>
              <div>Billable Months Count: <b>{billingPreview.totalMonthsCount}</b></div>
              <div>Months: {billingPreview.billableMonths?.join(', ')}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
