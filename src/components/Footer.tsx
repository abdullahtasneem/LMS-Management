import { Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} RizeX Multi-Tenant Education Management Platform. All rights reserved.
          </div>
          <div className="flex items-center gap-1">
            <span>Decoupled Architecture:</span>
            <span className="font-semibold text-slate-700">Next.js Frontend (Port 3000)</span>
            <span>+</span>
            <span className="font-semibold text-slate-700">Express Backend (Port 5000)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
