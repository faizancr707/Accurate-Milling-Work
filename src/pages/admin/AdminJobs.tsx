import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { apiRequest } from '../../lib/api';
import { MACHINING_SERVICES } from '../../data/workshopData';

interface JobOrder {
  id: number;
  job_number: string;
  customer_id: number;
  company_name: string;
  title: string;
  process_type: string;
  machine_assigned: string | null;
  operator_name: string | null;
  priority: 'low' | 'normal' | 'high' | 'urgent';
  status: 'queued' | 'in_progress' | 'quality_check' | 'completed' | 'delivered';
  due_date: string | null;
}

interface CustomerOption {
  id: number;
  company_name: string;
}

export function AdminJobs() {
  const [jobs, setJobs] = useState<JobOrder[]>([]);
  const [customers, setCustomers] = useState<CustomerOption[]>([]);
  const [form, setForm] = useState({
    customer_id: 0,
    title: '',
    process_type: 'Manual Milling',
    machine_assigned: '',
    operator_name: '',
    priority: 'normal' as JobOrder['priority'],
    due_date: '',
    notes: '',
  });
  const dialogRef = useRef<HTMLDialogElement>(null);

  const loadData = async () => {
    const [jRes, cRes] = await Promise.all([
      apiRequest<{ jobs: JobOrder[] }>('/jobs'),
      apiRequest<{ customers: CustomerOption[] }>('/customers'),
    ]);
    setJobs(jRes.jobs);
    setCustomers(cRes.customers);
    if (cRes.customers.length > 0 && form.customer_id === 0) {
      setForm((f) => ({ ...f, customer_id: cRes.customers[0].id }));
    }
  };

  useEffect(() => {
    document.title = 'Job Orders | Accurate Milling Works Admin';
    loadData();
  }, []);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    await apiRequest('/jobs', {
      method: 'POST',
      body: JSON.stringify(form),
    });
    dialogRef.current?.close();
    setForm((f) => ({ ...f, title: '', machine_assigned: '', operator_name: '', due_date: '', notes: '' }));
    loadData();
  };

  const updateJobStatus = async (id: number, status: JobOrder['status']) => {
    await apiRequest(`/jobs/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    setJobs((prev) => prev.map((j) => (j.id === id ? { ...j, status } : j)));
  };

  const deleteJob = async (id: number) => {
    if (!window.confirm('Delete this job order?')) return;
    await apiRequest(`/jobs/${id}`, { method: 'DELETE' });
    setJobs((prev) => prev.filter((j) => j.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-azure-900">Job Orders</h1>
          <p className="mt-1 text-sm text-slate-600">
            Schedule machines, assign operators, and track work-in-progress through quality check and delivery.
          </p>
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.showModal()}
          className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-bold text-azure-950 hover:bg-orange-400"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>New Job Order</span>
        </button>
      </div>

      <div
        tabIndex={0}
        role="region"
        aria-label="Job orders table"
        className="table-wrapper rounded-2xl border border-slate-200 bg-white shadow-sm"
      >
        <table className="responsive-stack-table text-left text-sm">
          <thead className="bg-azure-900 text-xs uppercase tracking-wider text-orange-200">
            <tr>
              <th className="px-4 py-3.5">Job #</th>
              <th className="px-4 py-3.5">Job &amp; Customer</th>
              <th className="px-4 py-3.5">Machine &amp; Operator</th>
              <th className="px-4 py-3.5">Priority</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-4 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {jobs.map((job) => (
              <tr key={job.id} className="hover:bg-orange-50/40">
                <td data-label="Job #" className="px-4 py-3.5 font-semibold text-azure-900">
                  {job.job_number}
                  {job.due_date && (
                    <span className="block text-xs font-normal text-slate-500">
                      Due: {new Date(job.due_date).toLocaleDateString()}
                    </span>
                  )}
                </td>
                <td data-label="Job & Customer" className="px-4 py-3.5">
                  <p className="font-semibold text-slate-900">{job.title}</p>
                  <p className="text-xs text-slate-500">
                    {job.company_name} &bull; {job.process_type}
                  </p>
                </td>
                <td data-label="Machine & Operator" className="px-4 py-3.5 text-xs text-slate-700">
                  <p className="font-medium">{job.machine_assigned || 'Unassigned'}</p>
                  <p className="text-slate-500">{job.operator_name || '-'}</p>
                </td>
                <td data-label="Priority" className="px-4 py-3.5">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                      job.priority === 'urgent'
                        ? 'bg-red-100 text-red-700'
                        : job.priority === 'high'
                          ? 'bg-orange-100 text-orange-700'
                          : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {job.priority}
                  </span>
                </td>
                <td data-label="Status" className="px-4 py-3.5">
                  <select
                    aria-label={`Status for ${job.job_number}`}
                    value={job.status}
                    onChange={(e) => updateJobStatus(job.id, e.target.value as JobOrder['status'])}
                    className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-azure-900"
                  >
                    <option value="queued">Queued</option>
                    <option value="in_progress">In Progress</option>
                    <option value="quality_check">Quality Check</option>
                    <option value="completed">Completed</option>
                    <option value="delivered">Delivered</option>
                  </select>
                </td>
                <td data-label="Actions" className="px-4 py-3.5 text-right">
                  <button
                    type="button"
                    aria-label={`Delete ${job.job_number}`}
                    onClick={() => deleteJob(job.id)}
                    className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <dialog ref={dialogRef} aria-labelledby="job-dialog-title" className="w-full max-w-lg rounded-2xl">
        <form onSubmit={handleCreate} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
          <div className="flex items-center justify-between">
            <h1 id="job-dialog-title" className="font-display text-xl font-bold text-azure-900">
              Create Job Order
            </h1>
            <button
              type="button"
              aria-label="Close modal"
              onClick={() => dialogRef.current?.close()}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div>
            <label htmlFor="job-customer" className="mb-1 block text-xs font-semibold text-azure-900">
              Customer *
            </label>
            <select
              id="job-customer"
              required
              value={form.customer_id}
              onChange={(e) => setForm({ ...form, customer_id: Number(e.target.value) })}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.company_name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="job-title" className="mb-1 block text-xs font-semibold text-azure-900">
              Job Title *
            </label>
            <input
              id="job-title"
              required
              placeholder="e.g., EN19 Shaft Turning (15 Nos)"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="job-process" className="mb-1 block text-xs font-semibold text-azure-900">
                Process
              </label>
              <select
                id="job-process"
                value={form.process_type}
                onChange={(e) => setForm({ ...form, process_type: e.target.value })}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                {MACHINING_SERVICES.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="job-priority" className="mb-1 block text-xs font-semibold text-azure-900">
                Priority
              </label>
              <select
                id="job-priority"
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value as JobOrder['priority'] })}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="low">Low</option>
                <option value="normal">Normal</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
            <div>
              <label htmlFor="job-machine" className="mb-1 block text-xs font-semibold text-azure-900">
                Machine Assigned
              </label>
              <input
                id="job-machine"
                placeholder="e.g., Vertical Mill VM-01"
                value={form.machine_assigned}
                onChange={(e) => setForm({ ...form, machine_assigned: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="job-operator" className="mb-1 block text-xs font-semibold text-azure-900">
                Operator Name
              </label>
              <input
                id="job-operator"
                placeholder="e.g., Ramesh Sawant"
                value={form.operator_name}
                onChange={(e) => setForm({ ...form, operator_name: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="job-due" className="mb-1 block text-xs font-semibold text-azure-900">
              Due Date
            </label>
            <input
              id="job-due"
              type="date"
              value={form.due_date}
              onChange={(e) => setForm({ ...form, due_date: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-orange-500 px-5 py-2 text-sm font-bold text-azure-950 hover:bg-orange-400"
            >
              Create Job Order
            </button>
          </div>
        </form>
      </dialog>
    </div>
  );
}
