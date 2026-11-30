import Link from 'next/link';
import { GraduationCap, Server, LogIn, LayoutDashboard } from 'lucide-react';

export function Navbar({ backendConnected = true }: { backendConnected?: boolean }) {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-indigo-100">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-slate-900">
                  RizeX <span className="text-indigo-600">EduCloud</span>
                </span>
                <span className="block text-[10px] text-slate-400 font-medium tracking-wide">
                  Next.js + Express Multi-Tenant EMS
                </span>
              </div>
            </Link>
          </div>

          {/* Status Indicator */}
          <div className="hidden md:flex items-center space-x-2 text-xs">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-slate-700">
              <Server className="w-3.5 h-3.5 text-slate-500" />
              Backend:
              <span className={`inline-block w-2 h-2 rounded-full ${backendConnected ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
              <span className="font-semibold text-slate-800">
                {backendConnected ? 'Express Port 5000 (Connected)' : 'Disconnected'}
              </span>
            </span>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center space-x-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 hover:text-indigo-600 rounded-lg hover:bg-slate-50 transition-colors"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>ড্যাশবোর্ড</span>
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm shadow-indigo-200 transition-all active:scale-[0.98]"
            >
              <LogIn className="w-4 h-4" />
              <span>লগইন করুন</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
