import Link from 'next/link';
import { 
  Users, 
  GraduationCap, 
  CreditCard, 
  CalendarCheck, 
  Sparkles, 
  Building2, 
  ExternalLink,
  ArrowUpRight,
  TrendingUp,
  ShieldCheck,
  UserCheck
} from 'lucide-react';
import { checkBackendHealth, getBackendUrl } from '@/lib/api';

export const revalidate = 0;

export default async function DashboardPage() {
  const health = await checkBackendHealth();

  const stats = [
    { title: 'মোট নিবন্ধিত শিক্ষার্থী', value: '১,৪৫০+', change: '+১২%', icon: GraduationCap, color: 'text-indigo-600 bg-indigo-50 border-indigo-100' },
    { title: 'টিচিং ও নন-টিচিং এইচআর স্টাফ', value: '৬৫ জন', change: '+৪ জন', icon: Users, color: 'text-emerald-600 bg-emerald-50 border-emerald-100' },
    { title: 'মাসিক টিউশন ফি রিকভারি', value: '৳ ৩,৫০,০০০', change: '৯৫% পেইড', icon: CreditCard, color: 'text-blue-600 bg-blue-50 border-blue-100' },
    { title: 'আজকের গড় উপস্থিতি (RFID/বায়ো)', value: '৯৩.৪%', change: '+২.১%', icon: CalendarCheck, color: 'text-purple-600 bg-purple-50 border-purple-100' },
  ];

  const quickModules = [
    {
      title: 'শিক্ষার্থী ও অ্যাডমিশন (কাস্টম ফিল্ড ও বিলিং)',
      desc: 'ডায়নামিক এক্সট্রা অ্যাডমিশন ফিল্ড এবং ভর্তির মাস বা বছরের শুরু থেকে বিলিং প্রিভিউ।',
      href: '/dashboard/students',
      tag: 'Students & Billing',
    },
    {
      title: 'ডায়নামিক এক্সাম গ্রেডিং ও ১-ক্লিক ক্লাস রেজাল্ট',
      desc: 'মাদ্রাসা (মুমতাজ), স্কুল/কলেজ (A+..F), এবং ইউনিভার্সিটি গ্রেডিং ও এক ক্লিকে ক্লাস রেজাল্ট।',
      href: '/dashboard/exams',
      tag: 'Exams & Grading',
    },
    {
      title: 'এইচআর ও স্টাফ পেমেন্ট সিস্টেম',
      desc: 'স্টাফদের ফুল ও পার্শিয়াল পেমেন্ট এবং সম্পূর্ণ স্থায়ী পেমেন্ট হিস্ট্রি।',
      href: '/dashboard/hr',
      tag: 'HR & Payroll',
    },
    {
      title: 'ছুটির আবেদন ও অ্যাক্টিভ QR গেট পাস',
      desc: 'নির্ধারিত ঘণ্টার নিচে অটো গেট পাস, বেশি হলে অ্যাপ্রুভাল এবং অ্যাক্টিভ QR কোড।',
      href: '/dashboard/gatepass',
      tag: 'Leave & Gate Pass',
    },
    {
      title: 'কন্ট্রোল সেন্টার ও ডায়নামিক পলিসি',
      desc: 'হিজরি/বাংলা/ইংরেজি একাডেমিক ইয়ার, এন্ট্রি/লেট টাইম এবং ইনস্টিটিউট মেনু ফিল্টারিং।',
      href: '/dashboard/settings',
      tag: 'Control Center',
    },
    {
      title: 'ফুল প্রোফাইল ও অ্যাকাউন্ট সেকশন',
      desc: 'প্রোফাইলের সম্পূর্ণ ডাটা দেখা এবং নিজের অ্যাকাউন্টের তথ্য আপডেট করা।',
      href: '/dashboard/profile',
      tag: 'Profile',
    },
  ];

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">সেন্ট্রাল অ্যাডমিন কন্ট্রোল ড্যাশবোর্ড</h1>
          <p className="text-sm text-slate-500 mt-1">
            Next.js ফ্রন্টএন্ড এবং Express ব্যাকএন্ডের সমন্বিত লাইভ স্ট্যাটাস
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl shadow-sm transition-all"
          >
            অ্যাকাউন্ট সুইচ করুন
          </Link>
          <a
            href={getBackendUrl('/', 'school')}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-xl border border-slate-200 shadow-sm transition-all"
          >
            <span>Express লাইভ পোর্টাল</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">{item.title}</span>
                <div className={`p-2 rounded-xl border ${item.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="text-2xl font-extrabold text-slate-900">{item.value}</span>
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                  {item.change}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Access Modules */}
      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">মূল সিস্টেম মডিউলে সরাসরি প্রবেশ</h2>
          <p className="text-xs text-slate-500">ব্যাকএন্ড এক্সপ্রেস সার্ভারের সম্পূর্ণ কার্যক্ষম মডিউলগুলো ওপেন করুন</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {quickModules.map((mod, idx) => (
            <Link
              key={idx}
              href={mod.href}
              className="group bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-indigo-300 transition-all flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 rounded-full">
                    {mod.tag}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <h3 className="font-bold text-slate-800 text-sm group-hover:text-indigo-600 transition-colors">
                  {mod.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {mod.desc}
                </p>
              </div>

              <div className="pt-4 mt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-medium text-indigo-600">
                <span>মডিউল ওপেন করুন</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
