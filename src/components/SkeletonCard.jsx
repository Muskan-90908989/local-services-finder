import React from 'react';

export default function SkeletonCard() {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm animate-pulse">
      <div className="flex justify-between items-start mb-4">
        <div className="h-6 bg-slate-200 rounded w-3/4"></div>
        <div className="h-6 w-6 bg-slate-200 rounded-full"></div>
      </div>
      <div className="space-y-3 mb-6">
        <div className="h-4 bg-slate-200 rounded w-1/2"></div>
        <div className="h-4 bg-slate-200 rounded w-2/3"></div>
        <div className="h-4 bg-slate-200 rounded w-1/3"></div>
      </div>
      <div className="h-10 bg-slate-200 rounded-xl w-full"></div>
    </div>
  );
}