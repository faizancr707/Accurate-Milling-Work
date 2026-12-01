import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Cog,
  FileUp,
  Gauge,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import {
  COMPLETED_PROJECTS,
  MACHINERY_GALLERY,
  MACHINING_SERVICES,
  buildWhatsAppLink,
} from '../data/workshopData';
import { EnquiryForm } from '../components/EnquiryForm';

export function HomePage() {
  useEffect(() => {
    document.title = 'Accurate Milling Works | Conventional Manual Machining & Industrial Job Work';
  }, []);

  return (
    <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-azure-950 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('/images/hero-workshop.jpg')" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-azure-950 via-azure-900/90 to-azure-900/60"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-200">
              <Cog className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
              Precision Conventional Machining &amp; Job Work
            </span>

            <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Accurate Milling Works
              <span className="mt-1 block text-orange-400">Built for Industrial Precision.</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Specialists in manual milling, center lathe work, radial drilling, horizontal boring,
              precision turning, threading, metal cutting, and custom component manufacturing for
              heavy engineering, hydraulics, and manufacturing plants.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                to="/quote"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-orange-500 px-6 py-3 text-sm font-bold text-azure-950 shadow-lg shadow-orange-500/25 transition hover:bg-orange-400"
              >
                <FileUp className="h-4 w-4" aria-hidden="true" />
                <span>Request Quote &amp; Upload Drawing</span>
              </Link>
              <Link
                to="/services"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-orange-300/40 bg-azure-900/70 px-6 py-3 text-sm font-semibold text-orange-100 transition hover:bg-azure-800"
              >
                <span>Explore Machining Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={buildWhatsAppLink('Hello Accurate Milling Works, I need a quote for a machining job.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-azure-700 bg-azure-800/80 px-5 py-3 text-sm font-semibold text-white transition hover:bg-azure-700"
              >
                <MessageCircle className="h-4 w-4 text-orange-400" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Precision Stats Strip */}
      <section className="border-b border-orange-200 bg-orange-50">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-azure-900 text-orange-400">
              <Gauge className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-azure-900">±0.015 mm</p>
              <p className="text-xs font-medium text-slate-600">Achievable Bore &amp; Turning Accuracy</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-azure-900 text-orange-400">
              <Award className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-azure-900">20+ Years</p>
              <p className="text-xs font-medium text-slate-600">Conventional Shop-Floor Expertise</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-azure-900 text-orange-400">
              <Clock className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-azure-900">24–48 Hrs</p>
              <p className="text-xs font-medium text-slate-600">Rapid Breakdown Spare Turnaround</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-azure-900 text-orange-400">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-azure-900">100% QC</p>
              <p className="text-xs font-medium text-slate-600">Calibrated Bore &amp; Micrometer Checks</p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Profile */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-orange-600">
              Company Profile
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-azure-900 sm:text-4xl">
              Dependable Craftsmanship for Heavy &amp; Custom Machining
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Accurate Milling Works is an industrial job-work machine shop dedicated to high-precision
              conventional machining. Unlike automated high-volume shops that turn away single prototypes,
              heavy castings, or urgent maintenance jobs, our master machinists excel at custom 1-off
              parts, reverse-engineered spares, and medium-batch industrial production.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                'DRO-equipped vertical & horizontal mills',
                'Heavy center lathes up to 2000 mm bed',
                'Ferrous, stainless, alloy & non-ferrous metals',
                'Drawing-based or sample-based manufacturing',
                'Strict dimensional & concentricity inspection',
                'Dedicated MIDC workshop with loading access',
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <img
              src="/images/milling-machine.jpg"
              alt="Conventional vertical milling machine cutting a steel manifold block"
              className="h-64 w-full rounded-2xl object-cover shadow-md ring-1 ring-slate-200 sm:h-72"
            />
            <img
              src="/images/lathe-turning.jpg"
              alt="Manual center lathe turning a precision stainless steel shaft"
              className="h-64 w-full rounded-2xl object-cover shadow-md ring-1 ring-slate-200 sm:mt-8 sm:h-72"
            />
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="bg-azure-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-orange-300">
                Machining Capabilities
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                Eight Core Industrial Processes
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-300 hover:text-orange-200"
            >
              <span>View full technical specs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MACHINING_SERVICES.map((service) => (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-2xl border border-azure-700 bg-azure-950/70 p-5 transition hover:border-orange-400/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500/15 text-orange-400">
                      <Wrench className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-azure-800 px-2.5 py-0.5 text-xs font-medium text-orange-200">
                      {service.tolerance}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{service.shortDesc}</p>
                </div>
                <div className="mt-5 border-t border-azure-800 pt-3">
                  <p className="text-xs text-slate-400">{service.capacity}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Machinery & Projects Preview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Machinery Preview */}
          <div>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-orange-600">
                  Shop Floor
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-azure-900 sm:text-3xl">
                  Conventional Machinery
                </h2>
              </div>
              <Link to="/machinery" className="text-sm font-semibold text-orange-600 hover:text-orange-500">
                All Machines &rarr;
              </Link>
            </div>
            <div className="mt-6 space-y-4">
              {MACHINERY_GALLERY.slice(0, 3).map((machine) => (
                <div
                  key={machine.id}
                  className="flex gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <img
                    src={machine.image}
                    alt={machine.name}
                    className="h-20 w-24 shrink-0 rounded-lg object-cover"
                  />
                  <div>
                    <span className="text-xs font-semibold text-orange-600">{machine.category}</span>
                    <h3 className="font-display text-base font-bold text-azure-900">{machine.name}</h3>
                    <p className="mt-0.5 text-xs text-slate-600">{machine.model}</p>
                    <p className="mt-1.5 text-xs font-medium text-azure-800">
                      Accuracy: {machine.accuracy}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Completed Projects Preview */}
          <div>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-orange-600">
                  Delivered Work
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-azure-900 sm:text-3xl">
                  Completed Projects
                </h2>
              </div>
              <Link to="/projects" className="text-sm font-semibold text-orange-600 hover:text-orange-500">
                View Portfolio &rarr;
              </Link>
            </div>
            <div className="mt-6 space-y-4">
              {COMPLETED_PROJECTS.slice(0, 3).map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-xl border border-slate-200 bg-orange-50/50 p-4 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md bg-azure-900 px-2.5 py-0.5 text-xs font-semibold text-orange-300">
                      {proj.process}
                    </span>
                    <span className="text-xs font-semibold text-slate-600">
                      {proj.material} &bull; {proj.tolerance}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-base font-bold text-azure-900">
                    {proj.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{proj.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry & Contact Section */}
      <section id="contact" className="border-t border-orange-200 bg-orange-50/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-widest text-orange-600">
                Get a Fast Estimate
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-azure-900">
                Send Your Drawing or Job Requirement
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                Upload PDF, DWG, DXF, STEP, or photo sketches directly. Our shop supervisor reviews
                material, tolerances, and machine availability to send an itemized quotation.
              </p>

              <div className="mt-8 space-y-4 rounded-2xl bg-azure-900 p-6 text-white shadow-md">
                <h3 className="font-display text-lg font-bold text-orange-300">
                  Direct Workshop Contact
                </h3>
                <div className="space-y-3 text-sm text-slate-200">
                  <p className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" aria-hidden="true" />
                    <span>Plot J-42, MIDC Industrial Estate, Bhosari, Pune 411026</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-orange-400" aria-hidden="true" />
                    <a href="tel:+919876543210" className="hover:text-orange-300">+91 98765 43210</a>
                  </p>
                  <p className="flex items-center gap-3">
                    <Clock className="h-4 w-4 shrink-0 text-orange-400" aria-hidden="true" />
                    <span>Mon – Sat: 8:30 AM – 7:30 PM</span>
                  </p>
                </div>
                <a
                  href={buildWhatsAppLink('Hello Accurate Milling Works, I want to discuss an urgent machining job.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-bold text-azure-950 transition hover:bg-orange-400"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
