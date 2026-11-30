import React from 'react';

interface TenantBadgeProps {
  type: string;
}

export function TenantBadge({ type }: TenantBadgeProps) {
  const getBadgeStyle = () => {
    switch (type) {
      case 'SCHOOL':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'COLLEGE':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'ALIA_MADRASA':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'QAWMI_MADRASA':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'UNIVERSITY':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const getLabel = () => {
    switch (type) {
      case 'SCHOOL':
        return 'স্কুল (NCTB)';
      case 'COLLEGE':
        return 'কলেজ (HSC)';
      case 'ALIA_MADRASA':
        return 'আলিয়া মাদ্রাসা';
      case 'QAWMI_MADRASA':
        return 'কওমি মাদ্রাসা';
      case 'UNIVERSITY':
        return 'বিশ্ববিদ্যালয়';
      default:
        return type;
    }
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getBadgeStyle()}`}>
      {getLabel()}
    </span>
  );
}
