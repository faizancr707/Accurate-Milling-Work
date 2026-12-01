import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRightCircle, Plus, Trash2, X } from 'lucide-react';
import { apiRequest } from '../../lib/api';
import { MACHINING_SERVICES } from '../../data/workshopData';

interface Quotation {
  id: number;
  quote_number: string;
  customer_id: number;
  company_name: string;
  contact_person: string;
  status: 'draft' | 'sent' | 'approved' | 'rejected';
  subtotal: number;
  tax_amount: number;
  total_amount: number;
  valid_until: string | null;
  created_at: string;
}

interface CustomerOption {
  id: number;
  company_name: string;
}

interface LineItem {
  description: string;
  process_type: string;
  material: string;
  quantity: number;
  unit_price: number;
}

export function AdminQuotations() {
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [customers, setCustomers] = useState<CustomerOption[]>([]);
  const [customerId, setCustomerId] = useState<number>(0);
  const [taxPercent, setTaxPercent] = useState(18);
  const [notes, setNotes] = useState('');
  const [items, setItems] = useState<LineItem[]>([
    { description: '', process_type: 'Manual Milling', material: 'EN19', quantity: 1, unit_price: 0 },
  ]);
  const [banner, setBanner] = useState('');
  const dialogRef = useRef<HTMLDialogElement>(null);

  const loadData = async () => {
    const [qRes, cRes] = await Promise.all([
      apiRequest<{ quotations: Quotation[] }>('/quotations'),
      apiRequest<{ customers: CustomerOption[] }>('/customers'),
    ]);
    setQuotations(qRes.quotations);
    setCustomers(cRes.customers);
    if (cRes.customers.length > 0 && customerId === 0) {
      setCustomerId(cRes.customers[0].id);
    }
  };

  useEffect(() => {
    document.title = 'Quotations | Accurate Milling Works Admin';
    loadData();
  }, []);

  const subtotal = items.reduce((s, i) => s + i.quantity * i.unit_price, 0);
  const totalWithTax = subtotal + (subtotal * taxPercent) / 100;

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    await apiRequest('/quotations', {
      method: 'POST',
      body: JSON.stringify({
        customer_id: customerId,
        status: 'sent',
        tax_percent: taxPercent,
        notes,
        items,
      }),
    });
    dialogRef.current?.close();
    setItems([{ description: '', process_type: 'Manual Milling', material: 'EN19', quantity: 1, unit_price: 0 }]);
    setNotes('');
    loadData();
  };

  const updateStatus = async (id: number, status: Quotation['status']) => {
    await apiRequest(`/quotations/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    setQuotations((prev) => prev.map((q) => (q.id === id ? { ...q, status } : q)));
  };

  const convertToJob = async (id: number) => {
    const res = await apiRequest<{ job_number: string }>(`/quotations/${id}/convert-to-job`, {
      method: 'POST',
    });
    setBanner(`Created Job Order ${res.job_number} from quotation.`);
  };

  const deleteQuote = async (id: number) => {
    if (!window.confirm('Delete this quotation?')) return;
    await apiRequest(`/quotations/${id}`, { method: 'DELETE' });
    setQuotations((prev) => prev.filter((q) => q.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-azure-900">Quotations</h1>
          <p className="mt-1 text-sm text-slate-600">
            Create itemized machining quotes with GST calculation and convert approved quotes to job orders.
          </p>
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.showModal()}
          className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-bold text-azure-950 hover:bg-orange-400"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>New Quotation</span>
        </button>
      </div>

      {banner && (
        <div role="status" className="rounded-xl border border-orange-200 bg-orange-50 px-4 py-3 text-sm font-medium text-azure-900">
          {banner}
        </div>
      )}

      <div
        tabIndex={0}
        role="region"
        aria-label="Quotations table"
        className="table-wrapper rounded-2xl border border-slate-200 bg-white shadow-sm"
      >
        <table className="responsive-stack-table text-left text-sm">
          <thead className="bg-azure-900 text-xs uppercase tracking-wider text-orange-200">
            <tr>
              <th className="px-4 py-3.5">Quote #</th>
              <th className="px-4 py-3.5">Customer</th>
              <th className="px-4 py-3.5">Total (Incl. GST)</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-4 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {quotations.map((q) => (
              <tr key={q.id} className="hover:bg-orange-50/40">
                <td data-label="Quote #" className="px-4 py-3.5 font-semibold text-azure-900">
                  {q.quote_number}
                  <span className="block text-xs font-normal text-slate-500">
                    {new Date(q.created_at).toLocaleDateString()}
                  </span>
                </td>
                <td data-label="Customer" className="px-4 py-3.5">
                  <p className="font-semibold text-slate-900">{q.company_name}</p>
                  <p className="text-xs text-slate-500">{q.contact_person}</p>
                </td>
                <td data-label="Total" className="px-4 py-3.5 font-semibold text-azure-900">
                  ₹{Number(q.total_amount).toLocaleString('en-IN')}
                </td>
                <td data-label="Status" className="px-4 py-3.5">
                  <select
                    aria-label={`Status for ${q.quote_number}`}
                    value={q.status}
                    onChange={(e) => updateStatus(q.id, e.target.value as Quotation['status'])}
                    className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold capitalize text-azure-900"
                  >
                    <option value="draft">Draft</option>
                    <option value="sent">Sent</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </td>
                <td data-label="Actions" className="px-4 py-3.5 text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => convertToJob(q.id)}
                      className="inline-flex items-center gap-1 rounded-md bg-azure-100 px-2.5 py-1 text-xs font-semibold text-azure-900 hover:bg-azure-200"
                    >
                      <ArrowRightCircle className="h-3.5 w-3.5 text-orange-600" aria-hidden="true" />
                      <span>To Job</span>
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${q.quote_number}`}
                      onClick={() => deleteQuote(q.id)}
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

      <dialog ref={dialogRef} aria-labelledby="quote-dialog-title" className="w-full max-w-2xl rounded-2xl">
        <form onSubmit={handleCreate} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
          <div className="flex items-center justify-between">
            <h1 id="quote-dialog-title" className="font-display text-xl font-bold text-azure-900">
              Create Quotation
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
              <label htmlFor="qt-customer" className="mb-1 block text-xs font-semibold text-azure-900">
                Customer *
              </label>
              <select
                id="qt-customer"
                required
                value={customerId}
                onChange={(e) => setCustomerId(Number(e.target.value))}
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
              <label htmlFor="qt-tax" className="mb-1 block text-xs font-semibold text-azure-900">
                GST (%)
              </label>
              <input
                id="qt-tax"
                type="number"
                min={0}
                max={100}
                value={taxPercent}
                onChange={(e) => setTaxPercent(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-azure-900">
                Line Items
              </span>
              <button
                type="button"
                onClick={() =>
                  setItems([
                    ...items,
                    { description: '', process_type: 'Manual Milling', material: 'MS', quantity: 1, unit_price: 0 },
                  ])
                }
                className="text-xs font-semibold text-orange-600 hover:underline"
              >
                + Add Line Item
              </button>
            </div>

            {items.map((item, idx) => (
              <div key={idx} className="grid gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:grid-cols-12">
                <input
                  required
                  placeholder="Part / Operation description"
                  value={item.description}
                  onChange={(e) => {
                    const next = [...items];
                    next[idx].description = e.target.value;
                    setItems(next);
                  }}
                  className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs sm:col-span-5"
                />
                <select
                  value={item.process_type}
                  onChange={(e) => {
                    const next = [...items];
                    next[idx].process_type = e.target.value;
                    setItems(next);
                  }}
                  className="rounded-md border border-slate-300 bg-white px-2 py-1.5 text-xs sm:col-span-3"
                >
                  {MACHINING_SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  min={1}
                  required
                  placeholder="Qty"
                  value={item.quantity}
                  onChange={(e) => {
                    const next = [...items];
                    next[idx].quantity = Number(e.target.value);
                    setItems(next);
                  }}
                  className="rounded-md border border-slate-300 bg-white px-2 py-1.5 text-xs sm:col-span-2"
                />
                <input
                  type="number"
                  min={0}
                  required
                  placeholder="Rate (₹)"
                  value={item.unit_price}
                  onChange={(e) => {
                    const next = [...items];
                    next[idx].unit_price = Number(e.target.value);
                    setItems(next);
                  }}
                  className="rounded-md border border-slate-300 bg-white px-2 py-1.5 text-xs sm:col-span-2"
                />
              </div>
            ))}
          </div>

          <div>
            <label htmlFor="qt-notes" className="mb-1 block text-xs font-semibold text-azure-900">
              Terms / Lead Time Notes
            </label>
            <textarea
              id="qt-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 pt-3">
            <p className="text-sm font-bold text-azure-900">
              Grand Total: ₹{totalWithTax.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
            </p>
            <div className="flex gap-2">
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
                Save Quotation
              </button>
            </div>
          </div>
        </form>
      </dialog>
    </div>
  );
}
