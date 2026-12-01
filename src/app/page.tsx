import Link from 'next/link';
import { 
  Building2, 
  Users, 
  ShieldCheck, 
  CreditCard, 
  BookOpen, 
  Sparkles, 
  Server, 
  ExternalLink, 
  ArrowRight,
  CheckCircle2,
  Lock,
  Layers
} from 'lucide-react';
import { TenantBadge } from '@/components/TenantBadge';
import { checkBackendHealth, fetchTenants, getBackendUrl } from '@/lib/api';

export const revalidate = 0; // Dynamic server component

export default async function HomePage() {
  const health = await checkBackendHealth();
  const tenants = await fetchTenants();
  const healthUrl = getBackendUrl('/api/v1/health');

  const sampleTenants = tenants.length > 0 ? tenants : [
    { id: 'ten-admin', name: 'RizeX Platform Super Administration', subdomain: 'admin', type: 'SCHOOL', status: 'ACTIVE' },
    { id: 'ten-school-001', name: 'RizeX Model School & College (NCTB)', subdomain: 'school', type: 'SCHOOL', status: 'ACTIVE' },
    { id: 'ten-college-002', name: 'RizeX Ideal Commerce College', subdomain: 'college', type: 'COLLEGE', status: 'ACTIVE' },
    { id: 'ten-alia-003', name: 'Darul Uloom Alia Kamil Madrasa', subdomain: 'aliamadrasa', type: 'ALIA_MADRASA', status: 'ACTIVE' },
    { id: 'ten-qawmi-004', name: 'Jamia Islamia Qawmi Madrasa', subdomain: 'qawmi', type: 'QAWMI_MADRASA', status: 'ACTIVE' },
  ];

  const features = [
    {
      title: 'মাল্টি-টেন্যান্ট SaaS আর্কিটেকচার',
      desc: 'প্রতিটি স্কুল, কলেজ, মাদ্রাসা ও বিশ্ববিদ্যালয়ের জন্য নিজস্ব সাবডোমেন ও পূর্ণ আইসোলেশন।',
      icon: Building2,
      color: 'text-indigo-600 bg-indigo-50 border-indigo-100',
    },
    {
      title: 'টিচিং ও নন-টিচিং এইচআর মডিউল',
      desc: 'অন-ডিমান্ড সিস্টেম লগইন অ্যাক্সেস কন্ট্রোল ও পে-রোল ম্যানেজমেন্ট।',
      icon: Users,
      color: 'text-emerald-600 bg-emerald-50 border-emerald-100',
    },
    {
      title: 'ডাইনামিক ফি স্ট্রাকচার ও ডিসকাউন্ট',
      desc: 'ক্লাস-লেভেল ডিফল্ট ফি, মারহালা ফি এবং স্টুডেন্ট-স্পেসিফিক রিকারিং ডিসকাউন্ট ইঞ্জিন।',
      icon: CreditCard,
      color: 'text-blue-600 bg-blue-50 border-blue-100',
    },
    {
      title: 'এআই কোয়েশ্চেন ও এক্সাম রেজাল্ট',
      desc: 'NCTB এবং কওমি মাদ্রাসার জন্য এআই ভিত্তিক স্বয়ংক্রিয় প্রশ্নপত্র ও গ্রেডিং সিস্টেম।',
      icon: Sparkles,
      color: 'text-purple-600 bg-purple-50 border-purple-100',
    },
    {
      title: 'বায়োমেট্রিক ও আরএফআইডি অ্যাটেনডেন্স',
      desc: 'ডিভাইস ইন্টিগ্রেশন, অভিভাবককে ইনস্ট্যান্ট এসএমএস অ্যালার্ট এবং গেটপাস ভেরিফিকেশন।',
      icon: ShieldCheck,
      color: 'text-amber-600 bg-amber-50 border-amber-100',
    },
    {
      title: 'ডিকাপল্ড মডার্ন ফ্রন্টএন্ড + ব্যাকএন্ড',
      desc: 'Next.js App Router (Port 3000) ও Express + Prisma হাই-পারফরম্যান্স API (Port 5000)।',
      icon: Layers,
      color: 'text-rose-600 bg-rose-50 border-rose-100',
    },
  ];

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      {/* Hero Section */}
      <div className="relative rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-8 sm:p-12 overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            Next.js App Router + Express Backend Decoupled
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            বাংলাদেশের শিক্ষাপ্রতিষ্ঠানের জন্য আধুনিক <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-sky-300">স্মার্ট ইএমএস প্ল্যাটফর্ম</span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            স্কুল, কলেজ, আলিয়া ও কওমি মাদ্রাসার জন্য সম্পূর্ণ স্বয়ংক্রিয় ক্লাউড এডুকেশন ম্যানেজমেন্ট সিস্টেম। 
            Next.js ফ্রন্টএন্ড এবং এক্সপ্রেস ব্যাকএন্ড আলাদা ফোল্ডারে স্বাধীনভাবে রান করছে।
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shadow-lg shadow-indigo-600/30 transition-all active:scale-[0.98]"
            >
              <span>সরাসরি লগইন করুন</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold backdrop-blur-sm border border-white/10 transition-all"
            >
              <span>ড্যাশবোর্ড ডেমো দেখুন</span>
            </Link>
          </div>
        </div>

        {/* Decorative Grid */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial from-indigo-500/10 to-transparent pointer-events-none" />
      </div>

      {/* Backend Health Check Box */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-xl ${health ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
              <Server className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-slate-800">Express API ব্যাকএন্ড স্ট্যাটাস</h3>
                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  health ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${health ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                  {health ? 'Active & Healthy' : 'Offline'}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {health ? (
                  <>
                    সার্ভিস: <span className="font-mono text-slate-700">{health.service}</span> (Port: <span className="font-mono font-bold text-indigo-600">{health.port}</span>) • সিংক টাইম: {new Date(health.timestamp).toLocaleTimeString()}
                  </>
                ) : (
                  'Express সার্ভার (port 5000) অফলাইনে আছে। npm run dev:backend কমান্ড চালিয়ে চালু করুন।'
                )}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={healthUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
            >
              <span>/api/v1/health টেস্ট করুন</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Multi-Tenant Quick Switcher Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">ইনস্টিটিউশন ডেমো ও সাবডোমেন পোর্টালে প্রবেশ</h2>
            <p className="text-sm text-slate-500">আপনার প্রয়োজনীয় শিক্ষা প্রতিষ্ঠানের ক্যাটাগরি বেছে নিয়ে সরাসরি সিস্টেমে ঢুকুন</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {sampleTenants.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <TenantBadge type={t.type} />
                  <span className="text-xs font-mono text-slate-400">?tenant={t.subdomain}</span>
                </div>

                <h3 className="font-bold text-slate-800 text-base leading-snug">{t.name}</h3>

                <p className="text-xs text-slate-500">
                  সাবডোমেন: <span className="font-semibold text-slate-700">{t.subdomain}</span> • স্ট্যাটাস: <span className="text-emerald-600 font-medium">{t.status}</span>
                </p>
              </div>

              <div className="pt-5 mt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                <Link
                  href={`/login?tenant=${t.subdomain}`}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 transition-colors"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Next.js লগইন</span>
                </Link>

                <a
                  href={getBackendUrl('/', t.subdomain)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
                >
                  <span>Express পোর্টাল</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Feature Highlights Grid */}
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">মূল কার্যকরী মডিউল ও সুবিধাসমূহ</h2>
          <p className="text-sm text-slate-500">একটি সমন্বিত সিস্টেম থেকেই সব ধরনের প্রাতিষ্ঠানিক কার্যক্রম পরিচালনা করুন</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${f.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-800 text-sm">{f.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
