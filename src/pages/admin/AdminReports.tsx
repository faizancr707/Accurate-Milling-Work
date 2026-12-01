import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { apiRequest } from '../../lib/api';

interface ReportsData {
  kpis: {
    total_enquiries: number;
    quoted_enquiries: number;
    total_quotations: number;
    approved_quotations: number;
    approved_value: number;
    pipeline_value: number;
    total_jobs: number;
    completed_jobs: number;
  };
  breakdowns: {
    services: Array<{ service_type: string; count: number }>;
    jobs: {
      queued_jobs: number;
      in_progress_jobs: number;
      quality_check_jobs: number;
      completed_jobs: number;
      delivered_jobs: number;
    };
  };
}

export function AdminReports() {
  const [data, setData] = useState<ReportsData | null>(null);

  useEffect(() => {
    document.title = 'Reports | Accurate Milling Works Admin';
    apiRequest<ReportsData>('/reports/summary').then(setData);
  }, []);

  if (!data) return <p className="text-sm text-slate-600">Generating workshop reports...</p>;

  const { kpis, breakdowns } = data;
  const quoteConversion =
    kpis.total_enquiries > 0
      ? Math.round((kpis.quoted_enquiries / kpis.total_enquiries) * 100)
      : 0;
  const approvalRate =
    kpis.total_quotations > 0
      ? Math.round((kpis.approved_quotations / kpis.total_quotations) * 100)
      : 0;

  const exportCsv = () => {
    const rows = [
      ['Metric', 'Value'],
      ['Total Enquiries', String(kpis.total_enquiries)],
      ['Quoted Enquiries', String(kpis.quoted_enquiries)],
      ['Enquiry-to-Quote Rate', `${quoteConversion}%`],
      ['Total Quotations', String(kpis.total_quotations)],
      ['Approved Quotations', String(kpis.approved_quotations)],
      ['Approved Value (INR)', String(kpis.approved_value)],
      ['Total Job Orders', String(kpis.total_jobs)],
      ['Completed/Delivered Jobs', String(kpis.completed_jobs)],
    ];
    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `accurate-milling-report-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-azure-900">Workshop Reports</h1>
          <p className="mt-1 text-sm text-slate-600">
            Conversion metrics, service demand distribution, and shop-floor throughput.
          </p>
        </div>
        <button
          type="button"
          onClick={exportCsv}
          className="inline-flex items-center gap-2 rounded-lg bg-azure-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-azure-800"
        >
          <Download className="h-4 w-4 text-orange-400" aria-hidden="true" />
          <span>Export CSV Summary</span>
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-semibold uppercase text-slate-500">Enquiry-to-Quote</p>
          <p className="mt-2 font-display text-3xl font-bold text-azure-900">{quoteConversion}%</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-semibold uppercase text-slate-500">Quote Approval Rate</p>
          <p className="mt-2 font-display text-3xl font-bold text-azure-900">{approvalRate}%</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-semibold uppercase text-slate-500">Approved Revenue</p>
          <p className="mt-2 font-display text-3xl font-bold text-orange-600">
            ₹{kpis.approved_value.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-semibold uppercase text-slate-500">Jobs Completed</p>
          <p className="mt-2 font-display text-3xl font-bold text-azure-900">
            {kpis.completed_jobs} / {kpis.total_jobs}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-lg font-bold text-azure-900">Enquiries by Machining Process</h2>
          <div className="mt-4 space-y-3">
            {breakdowns.services.map((s) => {
              const pct = kpis.total_enquiries > 0 ? Math.round((s.count / kpis.total_enquiries) * 100) : 0;
              return (
                <div key={s.service_type}>
                  <div className="flex justify-between text-xs font-semibold text-slate-700">
                    <span>{s.service_type}</span>
                    <span>{s.count} ({pct}%)</span>
                  </div>
                  <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-orange-500" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-lg font-bold text-azure-900">Job Order Pipeline</h2>
          <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
            {[
              ['Queued', breakdowns.jobs.queued_jobs],
              ['In Progress', breakdowns.jobs.in_progress_jobs],
              ['Quality Check', breakdowns.jobs.quality_check_jobs],
              ['Completed', breakdowns.jobs.completed_jobs],
              ['Delivered', breakdowns.jobs.delivered_jobs],
            ].map(([label, val]) => (
              <div key={String(label)} className="rounded-xl bg-orange-50/60 p-3.5">
                <dt className="text-xs font-medium text-slate-500">{label}</dt>
                <dd className="mt-1 font-display text-2xl font-bold text-azure-900">{Number(val || 0)}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}
