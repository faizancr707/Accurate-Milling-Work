import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FileCheck2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { EnquiryForm } from '../components/EnquiryForm';
import { buildWhatsAppLink } from '../data/workshopData';

export function QuotePage() {
  const [searchParams] = useSearchParams();
  const defaultService = searchParams.get('service') || 'Manual Milling';

  useEffect(() => {
    document.title = 'Request Quotation & Upload Drawing | Accurate Milling Works';
  }, []);

  return (
    <main className="bg-slate-50 pb-16">
      <section className="bg-azure-900 py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-orange-300">
            Engineering Quotation Desk
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
            Request a Quotation &amp; Upload Technical Drawing
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-200 sm:text-base">
            Attach your PDF, DWG, DXF, STEP, or sketch image. We review tolerances, material grade,
            and batch size to provide a competitive turnaround and quote.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <EnquiryForm defaultService={defaultService} />
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-orange-200 bg-orange-50 p-6">
              <div className="flex items-center gap-2.5 text-azure-900">
                <FileCheck2 className="h-5 w-5 text-orange-600" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold">Drawing Guidelines</h2>
              </div>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700">
                <li>&bull; Accepted formats: PDF, DWG, DXF, STEP, IGES, PNG, JPG</li>
                <li>&bull; Maximum file size: 10 MB per upload</li>
                <li>&bull; Mention critical tolerances (e.g. H7, ±0.02 mm)</li>
                <li>&bull; Specify if raw material is customer-supplied or workshop-procured</li>
              </ul>
            </div>

            <div className="rounded-2xl bg-azure-900 p-6 text-white">
              <h2 className="font-display text-lg font-bold text-orange-300">Need Urgent Breakdown Help?</h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Call or WhatsApp our shop floor supervisor directly for priority breakdown spares.
              </p>
              <div className="mt-4 space-y-3 text-sm">
                <a href="tel:+919876543210" className="flex items-center gap-2.5 hover:text-orange-300">
                  <Phone className="h-4 w-4 text-orange-400" aria-hidden="true" />
                  <span>+91 98765 43210</span>
                </a>
                <a href="mailto:info@accuratemilling.com" className="flex items-center gap-2.5 hover:text-orange-300">
                  <Mail className="h-4 w-4 text-orange-400" aria-hidden="true" />
                  <span>info@accuratemilling.com</span>
                </a>
                <p className="flex items-start gap-2.5 text-xs text-slate-300">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" aria-hidden="true" />
                  <span>Plot J-42, MIDC Industrial Estate, Bhosari, Pune 411026</span>
                </p>
              </div>
              <a
                href={buildWhatsAppLink('Hello Accurate Milling Works, I have an urgent breakdown machining requirement.')}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-bold text-azure-950 hover:bg-orange-400"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Supervisor</span>
              </a>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
