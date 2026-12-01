import { useEffect, useState } from 'react';
import { Download, Search, Trash2 } from 'lucide-react';
import { apiRequest } from '../../lib/api';

interface Enquiry {
  id: number;
  enquiry_code: string;
  name: string;
  company_name: string | null;
  email: string;
  phone: string;
  service_type: string;
  material: string | null;
  quantity: number;
  tolerance: string | null;
  description: string;
  drawing_original_name: string | null;
  status: 'new' | 'reviewed' | 'quoted' | 'closed';
  created_at: string;
}

export function AdminEnquiries() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchEnquiries = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set('search', search.trim());
      if (statusFilter) params.set('status', statusFilter);
      const res = await apiRequest<{ enquiries: Enquiry[] }>(`/enquiries?${params.toString()}`);
      setEnquiries(res.enquiries);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    document.title = 'Enquiries | Accurate Milling Works Admin';
    fetchEnquiries();
  }, [statusFilter]);

  const updateStatus = async (id: number, status: Enquiry['status']) => {
    await apiRequest(`/enquiries/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
  };

  const deleteEnquiry = async (id: number) => {
    if (!window.confirm('Delete this enquiry permanently?')) return;
    await apiRequest(`/enquiries/${id}`, { method: 'DELETE' });
    setEnquiries((prev) => prev.filter((e) => e.id !== id));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-azure-900">Customer Enquiries</h1>
        <p className="mt-1 text-sm text-slate-600">
          Review incoming quotation requests, download technical drawings, and track response status.
        </p>
      </div>

      <search>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchEnquiries();
          }}
          className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
        >
          <div className="relative flex-1 min-w-[220px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              type="search"
              aria-label="Search enquiries"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search code, customer, company, or process..."
              className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm"
            />
          </div>
          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            <option value="">All Statuses</option>
            <option value="new">New</option>
            <option value="reviewed">Reviewed</option>
            <option value="quoted">Quoted</option>
            <option value="closed">Closed</option>
          </select>
          <button
            type="submit"
            className="rounded-lg bg-azure-900 px-4 py-2 text-sm font-semibold text-white hover:bg-azure-800"
          >
            Search
          </button>
        </form>
      </search>

      <div
        tabIndex={0}
        role="region"
        aria-label="Customer enquiries table"
        className="table-wrapper rounded-2xl border border-slate-200 bg-white shadow-sm"
      >
        <table className="responsive-stack-table text-left text-sm">
          <thead className="bg-azure-900 text-xs uppercase tracking-wider text-orange-200">
            <tr>
              <th className="px-4 py-3.5">Code</th>
              <th className="px-4 py-3.5">Customer</th>
              <th className="px-4 py-3.5">Process &amp; Material</th>
              <th className="px-4 py-3.5">Drawing</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-4 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                  Loading enquiries...
                </td>
              </tr>
            ) : enquiries.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                  No enquiries found.
                </td>
              </tr>
            ) : (
              enquiries.map((enq) => (
                <tr key={enq.id} className="hover:bg-orange-50/40">
                  <td data-label="Code" className="px-4 py-3.5 font-semibold text-azure-900">
                    {enq.enquiry_code}
                    <span className="block text-xs font-normal text-slate-500">
                      {new Date(enq.created_at).toLocaleDateString()}
                    </span>
                  </td>
                  <td data-label="Customer" className="px-4 py-3.5">
                    <p className="font-semibold text-slate-900">{enq.company_name || enq.name}</p>
                    <p className="text-xs text-slate-500">
                      {enq.name} &bull; {enq.phone}
                    </p>
                  </td>
                  <td data-label="Process & Material" className="px-4 py-3.5">
                    <p className="font-medium text-azure-900">{enq.service_type}</p>
                    <p className="text-xs text-slate-500">
                      {enq.material || 'Material TBD'} &bull; Qty: {enq.quantity}
                      {enq.tolerance ? ` • ${enq.tolerance}` : ''}
                    </p>
                  </td>
                  <td data-label="Drawing" className="px-4 py-3.5">
                    {enq.drawing_original_name ? (
                      <a
                        href={`/api/enquiries/${enq.id}/drawing`}
                        className="inline-flex items-center gap-1.5 rounded-md bg-orange-100 px-2.5 py-1 text-xs font-semibold text-orange-700 hover:bg-orange-200"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="max-w-[140px] truncate">{enq.drawing_original_name}</span>
                      </a>
                    ) : (
                      <span className="text-xs text-slate-400">None</span>
                    )}
                  </td>
                  <td data-label="Status" className="px-4 py-3.5">
                    <select
                      aria-label={`Status for ${enq.enquiry_code}`}
                      value={enq.status}
                      onChange={(e) => updateStatus(enq.id, e.target.value as Enquiry['status'])}
                      className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold capitalize text-azure-900"
                    >
                      <option value="new">New</option>
                      <option value="reviewed">Reviewed</option>
                      <option value="quoted">Quoted</option>
                      <option value="closed">Closed</option>
                    </select>
                  </td>
                  <td data-label="Actions" className="px-4 py-3.5 text-right">
                    <button
                      type="button"
                      aria-label={`Delete enquiry ${enq.enquiry_code}`}
                      onClick={() => deleteEnquiry(enq.id)}
                      className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
