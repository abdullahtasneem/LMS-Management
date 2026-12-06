'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { 
  Lock, 
  User, 
  Building2, 
  KeyRound, 
  ArrowRight, 
  AlertCircle, 
  CheckCircle2, 
  Sparkles,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { loginUser, getBackendUrl } from '@/lib/api';

function LoginForm() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [tenant, setTenant] = useState('school');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loginResult, setLoginResult] = useState<any | null>(null);

  useEffect(() => {
    const t = searchParams.get('tenant');
    if (t) setTenant(t);
  }, [searchParams]);

  const demoAccounts = [
    {
      role: 'Super Admin',
      identifier: 'superadmin@rizex.io',
      password: 'admin123',
      tenant: 'admin',
      desc: 'প্ল্যাটফর্মের সর্বময় নিয়ন্ত্রক',
      color: 'bg-purple-50 text-purple-700 border-purple-200',
    },
    {
      role: 'School Admin',
      identifier: 'admin@school.rizexems.com',
      password: 'admin123',
      tenant: 'school',
      desc: 'মডেল স্কুল প্রিন্সিপাল',
      color: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    },
    {
      role: 'College Admin',
      identifier: 'admin@college.rizexems.com',
      password: 'admin123',
      tenant: 'college',
      desc: 'কমার্স কলেজ অ্যাডমিন',
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      role: 'Teacher',
      identifier: 'teacher@school.rizexems.com',
      password: 'teacher123',
      tenant: 'school',
      desc: 'ক্লাস টিচার ও গ্রেডিং',
      color: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      role: 'Student',
      identifier: 'RMSC-2026-0001',
      password: 'student123',
      tenant: 'school',
      desc: 'শিক্ষার্থী পোর্টাল',
      color: 'bg-amber-50 text-amber-700 border-amber-200',
    },
    {
      role: 'Parent',
      identifier: '01712000001',
      password: 'guardian123',
      tenant: 'school',
      desc: 'অভিভাবক পোর্টাল',
      color: 'bg-rose-50 text-rose-700 border-rose-200',
    },
  ];

  const handleFillDemo = (acc: typeof demoAccounts[0]) => {
    setIdentifier(acc.identifier);
    setPassword(acc.password);
    setTenant(acc.tenant);
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier || !password) {
      setError('দয়া করে ইউজারনেম এবং পাসওয়ার্ড প্রদান করুন');
      return;
    }

    setLoading(true);
    setError(null);
    setLoginResult(null);

    const result = await loginUser({
      identifier,
      password,
      tenant,
    });

    setLoading(false);

    if (result.success) {
      setLoginResult(result);
      if (result.token) {
        localStorage.setItem('rizex_token', result.token);
      }
    } else {
      setError(result.message || 'ইউজারনেম বা পাসওয়ার্ড সঠিক নয়।');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Side: Login Form */}
      <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-8 shadow-xl shadow-slate-200/50">
        <div className="space-y-2 mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            নিরাপদ মাল্টি-টেন্যান্ট লগইন
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">আপনার অ্যাকাউন্টে প্রবেশ করুন</h1>
          <p className="text-sm text-slate-500">
            শিক্ষা প্রতিষ্ঠান বাছাই করে আপনার ইউজারনেম ও পাসওয়ার্ড দিয়ে লগইন করুন
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-center gap-2">
            <AlertCircle className="w-5 h-5 flex-shrink-0 text-rose-600" />
            <span>{error}</span>
          </div>
        )}

        {loginResult && loginResult.success && (
          <div className="mb-6 p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-3">
            <div className="flex items-center gap-2 font-bold text-sm">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>লগইন সফল হয়েছে! স্বাগতম, {loginResult.user?.fullName}</span>
            </div>
            <div className="text-xs space-y-1 bg-white/70 p-3 rounded-xl border border-emerald-100">
              <p>রোল: <span className="font-semibold text-emerald-800">{loginResult.user?.role}</span></p>
              <p>সাবডোমেন: <span className="font-semibold text-emerald-800">{tenant}</span></p>
              {loginResult.token && (
                <p className="truncate text-slate-500">JWT Token: {loginResult.token.substring(0, 32)}...</p>
              )}
            </div>
            <div className="flex items-center gap-3 pt-1">
              <button
                onClick={() => router.push('/dashboard')}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold shadow-sm transition-all"
              >
                Next.js ড্যাশবোর্ডে যান
              </button>
              <a
                href={getBackendUrl('/', tenant)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-semibold border border-slate-200 transition-all"
              >
                <span>Express পোর্টাল খুলুন</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Tenant Selection */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              প্রতিষ্ঠান বা সাবডোমেন সিলেক্ট করুন
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Building2 className="w-4 h-4" />
              </div>
              <select
                value={tenant}
                onChange={(e) => setTenant(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
              >
                <option value="school">RizeX Model School & College (school)</option>
                <option value="college">RizeX Ideal Commerce College (college)</option>
                <option value="aliamadrasa">Darul Uloom Alia Kamil Madrasa (aliamadrasa)</option>
                <option value="qawmi">Jamia Islamia Qawmi Madrasa (qawmi)</option>
                <option value="admin">Super Admin Control Hub (admin)</option>
              </select>
            </div>
          </div>

          {/* Identifier */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              ইউজারনেম / ইমেইল / মোবাইল নম্বর
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <User className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="যেমন: admin, teacher1, বা superadmin"
                required
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              পাসওয়ার্ড
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-md shadow-indigo-200 flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50"
          >
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>যাচাই করা হচ্ছে...</span>
              </>
            ) : (
              <>
                <span>লগইন করুন</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>

      {/* Right Side: Demo Credentials Auto-Fill */}
      <div className="lg:col-span-5 bg-gradient-to-br from-slate-50 to-indigo-50/30 rounded-3xl border border-slate-200 p-6 space-y-4">
        <div className="flex items-center gap-2 text-indigo-700 font-bold text-sm">
          <Sparkles className="w-4 h-4" />
          <span>১-ক্লিকে ডেমো টেস্ট অ্যাকাউন্ট ফিল করুন</span>
        </div>

        <p className="text-xs text-slate-500 leading-relaxed">
          যেকোনো একটি রোলে ক্লিক করলে স্বয়ংক্রিয়ভাবে ফর্মটি পূরণ হয়ে যাবে। এরপর শুধু <strong>লগইন করুন</strong> বাটনে চাপ দিন:
        </p>

        <div className="space-y-2.5">
          {demoAccounts.map((acc, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleFillDemo(acc)}
              className="w-full text-left p-3 rounded-2xl border transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-between bg-white hover:bg-slate-50 border-slate-200 shadow-sm"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded-md text-[11px] font-bold border ${acc.color}`}>
                    {acc.role}
                  </span>
                  <span className="text-xs font-semibold text-slate-800">{acc.identifier}</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">{acc.desc} (tenant: {acc.tenant})</p>
              </div>
              <div className="text-xs font-mono font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded-lg">
                1-Click
              </div>
            </button>
          ))}
        </div>

        <div className="pt-3 border-t border-slate-200/80 text-[11px] text-slate-500">
          ডেমো পাসওয়ার্ড: <span className="font-mono font-bold text-slate-700">admin123 / teacher123 / student123 / guardian123</span>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-[calc(100vh-8rem)] py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto flex flex-col justify-center">
      <Suspense fallback={<div className="text-center py-12 text-slate-500">লোড হচ্ছে...</div>}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
