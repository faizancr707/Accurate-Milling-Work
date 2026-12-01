import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Wrench } from 'lucide-react';
import { MACHINING_SERVICES } from '../data/workshopData';

export function ServicesPage() {
  useEffect(() => {
    document.title = 'Machining Services | Accurate Milling Works';
  }, []);

  return (
    <main className="bg-slate-50 pb-16">
      <section className="bg-azure-900 py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-orange-300">
            Capabilities &amp; Tolerances
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
            Conventional Machining Services
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-200 sm:text-base">
            From single breakdown spare parts to batch industrial components, our workshop handles
            every manual machining operation under one roof.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {MACHINING_SERVICES.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-orange-300"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                      <Wrench className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h2 className="font-display text-xl font-bold text-azure-900">
                      {service.title}
                    </h2>
                  </div>
                  <span className="rounded-full bg-azure-900 px-3 py-1 text-xs font-semibold text-orange-300">
                    {service.tolerance}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">{service.shortDesc}</p>

                <div className="mt-4 rounded-xl bg-orange-50/70 p-3.5 text-xs">
                  <span className="font-semibold text-azure-900">Capacity: </span>
                  <span className="text-slate-700">{service.capacity}</span>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-azure-800">
                      Materials Machined
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {service.materials.map((mat) => (
                        <span
                          key={mat}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs text-slate-700"
                        >
                          {mat}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-azure-800">
                      Typical Applications
                    </h3>
                    <ul className="mt-2 space-y-1">
                      {service.applications.map((app) => (
                        <li key={app} className="flex items-center gap-1.5 text-xs text-slate-600">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-orange-500" aria-hidden="true" />
                          <span>{app}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <Link
                  to={`/quote?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-600 hover:text-orange-500"
                >
                  <span>Request Quote for {service.title}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
