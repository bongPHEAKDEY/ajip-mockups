import React from 'react';

const jobsData = [
  { title: 'Marketing Coordinator', applicants: 12, match: '84% avg match', status: 'Active' },
  { title: 'Barista — BKK1', applicants: 34, match: '76% avg match', status: 'Active' },
  { title: 'Store Manager', applicants: 7, match: 'slow to fill', status: 'Slow' },
  { title: 'Social Media Intern', applicants: 14, match: '79% avg match', status: 'Active' },
];

export function JobsAtAGlance() {
  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <h3 className="text-sm font-semibold text-slate-500 mb-6 uppercase tracking-wider">Jobs at a Glance</h3>
      <div className="space-y-6">
        {jobsData.map((job) => (
          <div key={job.title} className="flex justify-between items-start border-b border-slate-100 dark:border-slate-800 last:border-0 pb-4 last:pb-0">
            <div>
              <h4 className="font-semibold text-sm">{job.title}</h4>
              <p className="text-xs text-slate-500">{job.applicants} applicants · {job.match}</p>
            </div>
            <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-full ${job.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
              {job.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
