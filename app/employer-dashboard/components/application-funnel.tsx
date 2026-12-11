import React from 'react';

const funnelData = [
  { label: 'Applied', value: 67, percentage: 100, color: 'bg-indigo-500' },
  { label: 'Screened', value: 42, percentage: 63, color: 'bg-indigo-500' },
  { label: 'Shortlisted', value: 23, percentage: 55, color: 'bg-emerald-500' },
  { label: 'Hired', value: 2, percentage: 9, color: 'bg-lime-400' },
];

export function ApplicationFunnel() {
  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-sm font-semibold text-slate-500 mb-6 uppercase tracking-wider">Application Funnel</h3>
      <div className="space-y-6">
        {funnelData.map((item) => (
          <div key={item.label} className="grid grid-cols-[100px,1fr,40px] items-center gap-4">
            <span className="text-sm font-medium">{item.label}</span>
            <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div 
                className={`h-full ${item.color} rounded-full`} 
                style={{ width: `${item.percentage}%` }}
              />
            </div>
            <div className="text-sm font-bold text-right">
              {item.value} 
              {item.percentage !== 100 && <span className="text-xs text-slate-400 ml-1 font-normal">{item.percentage}%</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
