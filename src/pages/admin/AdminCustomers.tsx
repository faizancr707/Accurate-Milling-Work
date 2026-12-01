import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import { apiRequest } from '../../lib/api';

interface Customer {
  id: number;
  company_name: string;
  contact_person: string;
  email: string;
  phone: string;
  gst_number: string | null;
  address: string | null;
  notes: string | null;
  quotation_count?: number;
  job_count?: number;
}

const EMPTY_FORM = {
  company_name: '',
  contact_person: '',
  email: '',
  phone: '',
  gst_number: '',
  address: '',
  notes: '',
};

export function AdminCustomers() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<Customer | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const loadCustomers = async () => {
    const params = search.trim() ? `?search=${encodeURIComponent(search.trim())}` : '';
    const res = await apiRequest<{ customers: Customer[] }>(`/customers${params}`);
    setCustomers(res.customers);
  };

  useEffect(() => {
    document.title = 'Customers | Accurate Milling Works Admin';
    loadCustomers();
  }, []);

  const openCreate = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    dialogRef.current?.showModal();
  };

  const openEdit = (c: Customer) => {
    setEditing(c);
    setForm({
      company_name: c.company_name,
      contact_person: c.contact_person,
      email: c.email,
      phone: c.phone,
      gst_number: c.gst_number || '',
      address: c.address || '',
      notes: c.notes || '',
    });
    dialogRef.current?.showModal();
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (editing) {
      await apiRequest(`/customers/${editing.id}`, {
        method: 'PUT',
        body: JSON.stringify(form),
      });
    } else {
      await apiRequest('/customers', {
        method: 'POST',
        body: JSON.stringify(form),
      });
    }
    dialogRef.current?.close();
    loadCustomers();
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Delete this customer and all linked records?')) return;
    await apiRequest(`/customers/${id}`, { method: 'DELETE' });
    setCustomers((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-azure-900">Customers</h1>
          <p className="mt-1 text-sm text-slate-600">
            Manage industrial client accounts, contacts, GST numbers, and workshop notes.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-bold text-azure-950 hover:bg-orange-400"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add Customer</span>
        </button>
      </div>

      <search>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            loadCustomers();
          }}
          className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              type="search"
              aria-label="Search customers"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search company, contact person, phone, or email..."
              className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm"
            />
          </div>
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
        aria-label="Customers table"
        className="table-wrapper rounded-2xl border border-slate-200 bg-white shadow-sm"
      >
        <table className="responsive-stack-table text-left text-sm">
          <thead className="bg-azure-900 text-xs uppercase tracking-wider text-orange-200">
            <tr>
              <th className="px-4 py-3.5">Company</th>
              <th className="px-4 py-3.5">Contact</th>
              <th className="px-4 py-3.5">GST / Location</th>
              <th className="px-4 py-3.5">Activity</th>
              <th className="px-4 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {customers.map((c) => (
              <tr key={c.id} className="hover:bg-orange-50/40">
                <td data-label="Company" className="px-4 py-3.5 font-semibold text-azure-900">
                  {c.company_name}
                </td>
                <td data-label="Contact" className="px-4 py-3.5">
                  <p className="font-medium text-slate-900">{c.contact_person}</p>
                  <p className="text-xs text-slate-500">
                    {c.phone} &bull; {c.email}
                  </p>
                </td>
                <td data-label="GST / Location" className="px-4 py-3.5 text-xs text-slate-600">
                  <p className="font-medium">{c.gst_number || 'No GST'}</p>
                  <p className="max-w-xs truncate">{c.address || '-'}</p>
                </td>
                <td data-label="Activity" className="px-4 py-3.5 text-xs">
                  <span className="rounded-md bg-orange-100 px-2 py-0.5 font-semibold text-orange-700">
                    {c.quotation_count || 0} Quotes
                  </span>{' '}
                  <span className="rounded-md bg-azure-100 px-2 py-0.5 font-semibold text-azure-800">
                    {c.job_count || 0} Jobs
                  </span>
                </td>
                <td data-label="Actions" className="px-4 py-3.5 text-right">
                  <div className="inline-flex gap-1">
                    <button
                      type="button"
                      aria-label={`Edit ${c.company_name}`}
                      onClick={() => openEdit(c)}
                      className="rounded-md p-1.5 text-slate-500 hover:bg-azure-100 hover:text-azure-900"
                    >
                      <Pencil className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${c.company_name}`}
                      onClick={() => handleDelete(c.id)}
                      className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <dialog ref={dialogRef} aria-labelledby="customer-dialog-title" className="w-full max-w-lg rounded-2xl">
        <form onSubmit={handleSave} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl space-y-4">
          <div className="flex items-center justify-between">
            <h1 id="customer-dialog-title" className="font-display text-xl font-bold text-azure-900">
              {editing ? 'Edit Customer' : 'Add New Customer'}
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

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="cust-company" className="mb-1 block text-xs font-semibold text-azure-900">
                Company Name *
              </label>
              <input
                id="cust-company"
                required
                value={form.company_name}
                onChange={(e) => setForm({ ...form, company_name: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="cust-contact" className="mb-1 block text-xs font-semibold text-azure-900">
                Contact Person *
              </label>
              <input
                id="cust-contact"
                required
                value={form.contact_person}
                onChange={(e) => setForm({ ...form, contact_person: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="cust-email" className="mb-1 block text-xs font-semibold text-azure-900">
                Email *
              </label>
              <input
                id="cust-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="cust-phone" className="mb-1 block text-xs font-semibold text-azure-900">
                Phone *
              </label>
              <input
                id="cust-phone"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="cust-gst" className="mb-1 block text-xs font-semibold text-azure-900">
              GST / Tax Number
            </label>
            <input
              id="cust-gst"
              value={form.gst_number}
              onChange={(e) => setForm({ ...form, gst_number: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label htmlFor="cust-address" className="mb-1 block text-xs font-semibold text-azure-900">
              Address
            </label>
            <textarea
              id="cust-address"
              rows={2}
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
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
              {editing ? 'Save Changes' : 'Create Customer'}
            </button>
          </div>
        </form>
      </dialog>
    </div>
  );
}
