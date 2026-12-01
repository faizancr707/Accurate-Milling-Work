import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { COMPLETED_PROJECTS } from '../data/workshopData';

export function ProjectsPage() {
  useEffect(() => {
    document.title = 'Completed Projects | Accurate Milling Works';
  }, []);

  return (
    <main className="bg-slate-50 pb-16">
      <section className="bg-azure-900 py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-orange-300">
            Proven Industrial Track Record
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
            Completed Projects &amp; Case Studies
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-200 sm:text-base">
            Representative components machined at Accurate Milling Works for hydraulics, automation,
            transmission, and heavy engineering clients.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          {COMPLETED_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <img
                src={project.image}
                alt={project.title}
                className="h-56 w-full object-cover"
              />
              <div className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">
                    {project.process}
                  </span>
                  <span className="text-xs font-medium text-slate-500">{project.clientSector}</span>
                </div>

                <h2 className="mt-3 font-display text-xl font-bold text-azure-900">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{project.summary}</p>

                <dl className="mt-5 grid grid-cols-3 gap-3 rounded-xl bg-slate-50 p-3.5 text-xs">
                  <div>
                    <dt className="text-slate-500">Material</dt>
                    <dd className="mt-0.5 font-semibold text-azure-900">{project.material}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Tolerance</dt>
                    <dd className="mt-0.5 font-semibold text-azure-900">{project.tolerance}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Batch Size</dt>
                    <dd className="mt-0.5 font-semibold text-azure-900">{project.batchSize}</dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-azure-900 p-8 text-center text-white">
          <h2 className="font-display text-2xl font-bold">Have a Custom Component Drawing?</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-200">
            Send us your CAD file, PDF blueprint, or physical sample details for a fast machining estimate.
          </p>
          <Link
            to="/quote"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-orange-500 px-6 py-3 text-sm font-bold text-azure-950 hover:bg-orange-400"
          >
            <span>Request a Quotation</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
