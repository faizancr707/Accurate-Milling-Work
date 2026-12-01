import { useState, useRef, type FormEvent } from 'react';
import { Upload, CheckCircle2, FileText, X, MessageCircle, AlertCircle } from 'lucide-react';
import { MACHINING_SERVICES } from '../data/workshopData';
import { apiRequest } from '../lib/api';

interface EnquiryResponse {
  id: number;
  enquiry_code: string;
  whatsapp_url: string;
  message: string;
}

interface EnquiryFormProps {
  defaultService?: string;
}

export function EnquiryForm({ defaultService = 'Manual Milling' }: EnquiryFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState<EnquiryResponse | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(':invalid');
      firstInvalid?.focus();
      return;
    }

    setSubmitting(true);
    setErrorMsg('');

    try {
      const formData = new FormData(form);
      if (selectedFile) {
        formData.set('drawing', selectedFile);
      }

      const data = await apiRequest<EnquiryResponse>('/enquiries', {
        method: 'POST',
        body: formData,
      });

      setResult(data);
      setSelectedFile(null);
      form.reset();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to submit enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-orange-200 bg-orange-50 p-8 text-azure-950 shadow-sm"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-white">
            <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
              Enquiry Reference: {result.enquiry_code}
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-azure-900">
              Quotation Request Received
            </h3>
            <p className="mt-2 text-sm text-slate-700">{result.message}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={result.whatsapp_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-azure-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-azure-800"
              >
                <MessageCircle className="h-4 w-4 text-orange-400" aria-hidden="true" />
                <span>Send Reference on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => setResult(null)}
                className="rounded-lg border border-azure-900/20 bg-white px-5 py-2.5 text-sm font-semibold text-azure-900 transition hover:bg-orange-100"
              >
                Submit Another Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      noValidate
    >
      {errorMsg && (
        <div
          role="alert"
          className="flex items-center gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-name" className="mb-1.5 block text-sm font-semibold text-azure-900">
            Full Name <span aria-hidden="true" className="text-orange-600">*</span>
          </label>
          <input
            id="enq-name"
            name="name"
            type="text"
            required
            minLength={2}
            autoComplete="name"
            placeholder="e.g., Rajesh Kulkarni"
            className="field-input w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-slate-900"
          />
          <div className="error-msg">
            <span role="img" aria-label="Error">!</span> Please enter your full name (at least 2 characters).
          </div>
        </div>

        <div>
          <label htmlFor="enq-company" className="mb-1.5 block text-sm font-semibold text-azure-900">
            Company / Organization
          </label>
          <input
            id="enq-company"
            name="company_name"
            type="text"
            autoComplete="organization"
            placeholder="e.g., Apex Heavy Hydraulics Pvt. Ltd."
            className="field-input w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-slate-900"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-email" className="mb-1.5 block text-sm font-semibold text-azure-900">
            Email Address <span aria-hidden="true" className="text-orange-600">*</span>
          </label>
          <input
            id="enq-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="you@company.com"
            className="field-input w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-slate-900"
          />
          <div className="error-msg">
            <span role="img" aria-label="Error">!</span> Enter a valid email address (e.g., name@company.com).
          </div>
        </div>

        <div>
          <label htmlFor="enq-phone" className="mb-1.5 block text-sm font-semibold text-azure-900">
            Phone / WhatsApp Number <span aria-hidden="true" className="text-orange-600">*</span>
          </label>
          <input
            id="enq-phone"
            name="phone"
            type="tel"
            required
            minLength={7}
            autoComplete="tel"
            placeholder="+91 98765 43210"
            className="field-input w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-slate-900"
          />
          <div className="error-msg">
            <span role="img" aria-label="Error">!</span> Please enter a valid phone number.
          </div>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <label htmlFor="enq-service" className="mb-1.5 block text-sm font-semibold text-azure-900">
            Machining Process <span aria-hidden="true" className="text-orange-600">*</span>
          </label>
          <select
            id="enq-service"
            name="service_type"
            required
            defaultValue={defaultService}
            className="field-input w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900"
          >
            {MACHINING_SERVICES.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="enq-material" className="mb-1.5 block text-sm font-semibold text-azure-900">
            Material
          </label>
          <input
            id="enq-material"
            name="material"
            type="text"
            placeholder="e.g., EN19, SS 304, MS"
            className="field-input w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-slate-900"
          />
        </div>

        <div>
          <label htmlFor="enq-qty" className="mb-1.5 block text-sm font-semibold text-azure-900">
            Quantity
          </label>
          <input
            id="enq-qty"
            name="quantity"
            type="number"
            min={1}
            defaultValue={1}
            className="field-input w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-slate-900"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-tolerance" className="mb-1.5 block text-sm font-semibold text-azure-900">
            Required Tolerance
          </label>
          <input
            id="enq-tolerance"
            name="tolerance"
            type="text"
            placeholder="e.g., ±0.02 mm or H7"
            className="field-input w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-slate-900"
          />
        </div>

        <div>
          <label htmlFor="enq-drawing" className="mb-1.5 block text-sm font-semibold text-azure-900">
            Technical Drawing (Optional)
          </label>
          <div className="flex items-center gap-2">
            <input
              ref={fileInputRef}
              id="enq-drawing"
              name="drawing"
              type="file"
              accept=".pdf,.dwg,.dxf,.step,.stp,.iges,.igs,.png,.jpg,.jpeg,.webp"
              onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
              className="visually-hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg border border-dashed border-azure-700/40 bg-orange-50/60 px-3.5 py-2 text-sm font-medium text-azure-900 transition hover:border-orange-500 hover:bg-orange-50"
            >
              <Upload className="h-4 w-4 text-orange-600" aria-hidden="true" />
              <span>{selectedFile ? 'Change Drawing' : 'Upload PDF / CAD / Image'}</span>
            </button>
            {selectedFile && (
              <button
                type="button"
                aria-label="Remove selected file"
                onClick={() => {
                  setSelectedFile(null);
                  if (fileInputRef.current) fileInputRef.current.value = '';
                }}
                className="inline-flex min-h-[46px] min-w-[46px] items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
          {selectedFile ? (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-azure-800">
              <FileText className="h-3.5 w-3.5 text-orange-500" aria-hidden="true" />
              <span className="truncate">{selectedFile.name}</span>
              <span className="text-slate-500">({(selectedFile.size / 1024).toFixed(0)} KB)</span>
            </p>
          ) : (
            <p className="mt-1 text-xs text-slate-500">
              PDF, DWG, DXF, STEP, IGES, PNG, JPG (max 10 MB)
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="enq-description" className="mb-1.5 block text-sm font-semibold text-azure-900">
          Job Description &amp; Dimensions <span aria-hidden="true" className="text-orange-600">*</span>
        </label>
        <textarea
          id="enq-description"
          name="description"
          rows={4}
          required
          minLength={5}
          placeholder="Describe key dimensions, surface finish, thread pitch, delivery timeline, or whether raw material is supplied..."
          className="field-input w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-slate-900"
        />
        <div className="error-msg">
          <span role="img" aria-label="Error">!</span> Please describe your machining requirement (at least 5 characters).
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <p className="text-xs text-slate-500">
          Direct quote response within 4 business hours.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-orange-500 px-7 py-3 text-sm font-bold text-azure-950 shadow-md shadow-orange-500/20 transition hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? 'Submitting Request...' : 'Submit Quotation Request'}
        </button>
      </div>
    </form>
  );
}
