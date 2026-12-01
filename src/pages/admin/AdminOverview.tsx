import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardList, FileSpreadsheet, Inbox, IndianRupee, Users } from 'lucide-react';
import { apiRequest } from '../../lib/api';

interface SummaryResponse {
  kpis: {
    total_customers: number;
    total_enquiries: number;
    new_enquiries: number;
    quoted_enquiries: number;
    total_quotations: number;
    approved_quotations: number;
    approved_value: number;
    pipeline_value: number;
    total_jobs: number;
    active_jobs: number;
    completed_jobs: number;
  };
  recentEnquiries: Array<{
    id: number;
    enquiry_code: string;
    name: string;
    company_name: string | null;
    service_type: string;
    status: string;
    created_at: string;
  }>;
  activeJobs: Array<{
    id: number;
    job_number: string;
    title: string;
    process_type: string;
    machine_assigned: string | null;
    priority: string;
    status: string;
    due_date: string | null;
    company_name: string;
  }>;
}

export function AdminOverview() {
  const [data, setData] = useState<SummaryResponse | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    document.title = 'Dashboard Overview | Accurate Milling Works';
    apiRequest<SummaryResponse>('/reports/summary')
      .then(setData)
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load dashboard.'));
  }, []);

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
        {error}
      </div>
    );
  }

  if (!data) {
    return <p className="text-sm text-slate-600">Loading workshop metrics...</p>;
  }

  const { kpis } = data;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-azure-900 sm:text-3xl">
            Workshop Overview
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Live summary of enquiries, quotations, shop-floor job orders, and customers.
          </p>
        </div>
        <div className="flex gap-2.5">
          <Link
            to="/admin/quotations"
            className="rounded-lg bg-orange-500 px-4 py-2 text-sm font-bold text-azure-950 hover:bg-orange-400"
          >
            New Quotation
          </Link>
          <Link
            to="/admin/jobs"
            className="rounded-lg bg-azure-900 px-4 py-2 text-sm font-semibold text-white hover:bg-azure-800"
          >
            New Job Order
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              New Enquiries
            </span>
            <Inbox className="h-5 w-5 text-orange-500" aria-hidden="true" />
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-azure-900">{kpis.new_enquiries}</p>
          <p className="mt-1 text-xs text-slate-500">{kpis.total_enquiries} total enquiries</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Quotations
            </span>
            <FileSpreadsheet className="h-5 w-5 text-orange-500" aria-hidden="true" />
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-azure-900">{kpis.total_quotations}</p>
          <p className="mt-1 text-xs text-slate-500">{kpis.approved_quotations} approved</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Approved Value
            </span>
            <IndianRupee className="h-5 w-5 text-orange-500" aria-hidden="true" />
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-azure-900">
            ₹{kpis.approved_value.toLocaleString('en-IN')}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Pipeline: ₹{kpis.pipeline_value.toLocaleString('en-IN')}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Active Jobs
            </span>
            <ClipboardList className="h-5 w-5 text-orange-500" aria-hidden="true" />
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-azure-900">{kpis.active_jobs}</p>
          <p className="mt-1 text-xs text-slate-500">{kpis.completed_jobs} completed</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Customers
            </span>
            <Users className="h-5 w-5 text-orange-500" aria-hidden="true" />
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-azure-900">{kpis.total_customers}</p>
          <p className="mt-1 text-xs text-slate-500">Registered industrial accounts</p>
        </div>
      </div>

      {/* Recent Enquiries & Active Jobs */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-azure-900">Recent Enquiries</h2>
            <Link to="/admin/enquiries" className="text-xs font-semibold text-orange-600 hover:underline">
              View All &rarr;
            </Link>
          </div>
          <div className="mt-4 divide-y divide-slate-100">
            {data.recentEnquiries.map((enq) => (
              <div key={enq.id} className="flex items-center justify-between gap-3 py-3">
                <div>
                  <p className="text-sm font-semibold text-azure-900">
                    {enq.enquiry_code} &bull; {enq.company_name || enq.name}
                  </p>
                  <p className="text-xs text-slate-500">{enq.service_type}</p>
                </div>
                <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-semibold capitalize text-orange-700">
                  {enq.status}
                </span>
              </div>
            ))}
            {data.recentEnquiries.length === 0 && (
              <p className="py-4 text-sm text-slate-500">No enquiries yet.</p>
            )}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-azure-900">Active Shop-Floor Jobs</h2>
            <Link to="/admin/jobs" className="text-xs font-semibold text-orange-600 hover:underline">
              Manage Jobs &rarr;
            </Link>
          </div>
          <div className="mt-4 divide-y divide-slate-100">
            {data.activeJobs.map((job) => (
              <div key={job.id} className="flex items-center justify-between gap-3 py-3">
                <div>
                  <p className="text-sm font-semibold text-azure-900">
                    {job.job_number} &bull; {job.title}
                  </p>
                  <p className="text-xs text-slate-500">
                    {job.company_name} {job.machine_assigned ? `• ${job.machine_assigned}` : ''}
                  </p>
                </div>
                <span className="rounded-full bg-azure-100 px-2.5 py-0.5 text-xs font-semibold capitalize text-azure-800">
                  {job.status.replace('_', ' ')}
                </span>
              </div>
            ))}
            {data.activeJobs.length === 0 && (
              <p className="py-4 text-sm text-slate-500">No active job orders.</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
