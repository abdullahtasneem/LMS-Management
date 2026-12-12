'use client';

import { useState } from 'react';
import Link from 'next/link';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function ExamsPage() {
  const [lang, setLang] = useState<'bn' | 'en'>('bn');
  const [instituteType, setInstituteType] = useState('QAWMI_MADRASA');
  const [className, setClassName] = useState('Class 10');
  const [scale, setScale] = useState<any[]>([]);
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  async function loadGradeScale() {
    setLoading(true);
    try {
      const res = await fetch(`${API}/api/v1/exams/grade-scale?instituteType=${instituteType}`);
      const data = await res.json();
      setScale(data.scale || []);
    } finally {
      setLoading(false);
    }
  }

  async function generateClassResult() {
    setLoading(true);
    try {
      const res = await fetch(
        `${API}/api/v1/exams/class-result?instituteType=${instituteType}&className=${encodeURIComponent(className)}`
      );
      const data = await res.json();
      setResults(data.results || []);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between border-b pb-4">
        <div>
          <h1 className="text-xl font-bold">
            {lang === 'bn' ? 'ডায়নামিক এক্সাম গ্রেডিং ও ১-ক্লিক ক্লাস রেজাল্ট' : 'Dynamic Exam Grading & 1-Click Class Result'}
          </h1>
          <Link href="/dashboard" className="text-xs text-indigo-600 underline">
            {lang === 'bn' ? '← ড্যাশবোর্ডে ফিরুন' : '← Back to Dashboard'}
          </Link>
        </div>
        <button
          onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
          className="px-3 py-1.5 text-xs font-semibold border rounded-lg bg-white"
        >
          {lang === 'bn' ? 'English' : 'বাংলা'}
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl border flex flex-wrap gap-3 items-end">
        <div>
          <label className="block text-xs font-medium mb-1">{lang === 'bn' ? 'প্রতিষ্ঠানের ধরন' : 'Institute Type'}</label>
          <select
            value={instituteType}
            onChange={(e) => setInstituteType(e.target.value)}
            className="border rounded-lg px-3 py-2 text-sm"
          >
            <option value="QAWMI_MADRASA">Qawmi Madrasa (মুমতাজ/জায়্যিদ)</option>
            <option value="ALIA_MADRASA">Alia Madrasa</option>
            <option value="SCHOOL">School (A+, A, A-, B, C)</option>
            <option value="COLLEGE">College</option>
            <option value="UNIVERSITY">University (4.00 CGPA)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">{lang === 'bn' ? 'ক্লাস' : 'Class'}</label>
          <input
            value={className}
            onChange={(e) => setClassName(e.target.value)}
            className="border rounded-lg px-3 py-2 text-sm"
          />
        </div>
        <button onClick={loadGradeScale} disabled={loading} className="px-4 py-2 bg-slate-800 text-white text-xs rounded-lg">
          {lang === 'bn' ? 'গ্রেড স্কেল দেখুন' : 'Load Grade Scale'}
        </button>
        <button onClick={generateClassResult} disabled={loading} className="px-4 py-2 bg-indigo-600 text-white text-xs rounded-lg">
          {lang === 'bn' ? '১-ক্লিক ক্লাস রেজাল্ট' : '1-Click Class Result'}
        </button>
      </div>

      {scale.length > 0 && (
        <div className="bg-white p-4 rounded-xl border">
          <h2 className="font-semibold text-sm mb-2">{lang === 'bn' ? 'গ্রেডিং স্কেল' : 'Active Grade Scale'}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {scale.map((b, i) => (
              <div key={i} className="p-2 border rounded-lg text-xs">
                <div className="font-bold">{lang === 'bn' ? b.gradeBn : b.grade}</div>
                <div>Min: {b.min}% | GPA: {b.gpa}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {results.length > 0 && (
        <div className="bg-white p-4 rounded-xl border overflow-x-auto">
          <h2 className="font-semibold text-sm mb-3">{className} — {lang === 'bn' ? 'ক্লাস রেজাল্ট' : 'Class Result'}</h2>
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b">
                <th className="py-2">Roll</th>
                <th className="py-2">Name</th>
                <th className="py-2">%</th>
                <th className="py-2">Grade</th>
                <th className="py-2">GPA</th>
              </tr>
            </thead>
            <tbody>
              {results.map((r, i) => (
                <tr key={i} className="border-b">
                  <td className="py-2">{r.rollNumber}</td>
                  <td className="py-2">{r.name}</td>
                  <td className="py-2">{r.percentage}%</td>
                  <td className="py-2 font-semibold">{lang === 'bn' ? r.gradeBn : r.grade}</td>
                  <td className="py-2">{r.gpa}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
