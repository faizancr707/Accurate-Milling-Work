import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Maximize2, X } from 'lucide-react';
import { MACHINERY_GALLERY, type MachineItem } from '../data/workshopData';

const CATEGORIES = ['All', 'Milling', 'Lathe', 'Drilling & Boring', 'Cutting & Grinding'] as const;

export function MachineryPage() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [activeMachine, setActiveMachine] = useState<MachineItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    document.title = 'Machinery Gallery | Accurate Milling Works';
  }, []);

  const openMachineModal = (machine: MachineItem) => {
    setActiveMachine(machine);
    dialogRef.current?.showModal();
  };

  const closeMachineModal = () => {
    dialogRef.current?.close();
    setActiveMachine(null);
  };

  const filtered =
    selectedCategory === 'All'
      ? MACHINERY_GALLERY
      : MACHINERY_GALLERY.filter((m) => m.category === selectedCategory);

  return (
    <main className="bg-slate-50 pb-16">
      <section className="bg-azure-900 py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-orange-300">
            Workshop Equipment
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
            Machinery Gallery
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-200 sm:text-base">
            Well-maintained, calibrated conventional machines equipped with digital readouts (DRO),
            precision dividing heads, and heavy-duty workholding.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter machinery by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              aria-pressed={selectedCategory === cat}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-azure-900 text-orange-300 shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-orange-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((machine) => (
            <article
              key={machine.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-orange-300"
            >
              <div className="relative h-52 overflow-hidden bg-azure-950">
                <img
                  src={machine.image}
                  alt={machine.name}
                  className="h-full w-full object-cover transition duration-300 hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-azure-950/85 px-3 py-1 text-xs font-semibold text-orange-300 backdrop-blur-sm">
                  {machine.category}
                </span>
              </div>
              <div className="p-5">
                <h2 className="font-display text-lg font-bold text-azure-900">{machine.name}</h2>
                <p className="mt-1 text-xs text-slate-500">{machine.model}</p>

                <ul className="mt-4 space-y-1.5">
                  {machine.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-orange-500" aria-hidden="true" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
                  <span className="text-xs font-semibold text-azure-800">
                    Accuracy: {machine.accuracy}
                  </span>
                  <button
                    type="button"
                    onClick={() => openMachineModal(machine)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-600 hover:text-orange-500"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Inspect Specs</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Native <dialog> modal per Modern Web Guidance */}
      <dialog
        ref={dialogRef}
        aria-labelledby="machine-dialog-title"
        onClose={() => setActiveMachine(null)}
        className="w-full max-w-2xl rounded-2xl"
      >
        {activeMachine && (
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div className="relative h-64 bg-azure-950">
              <img
                src={activeMachine.image}
                alt={activeMachine.name}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                autoFocus
                aria-label="Close machine specifications"
                onClick={closeMachineModal}
                className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-azure-950/80 text-white hover:bg-orange-500 hover:text-azure-950"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-6">
              <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
                {activeMachine.category}
              </span>
              <h1 id="machine-dialog-title" className="mt-1 font-display text-2xl font-bold text-azure-900">
                {activeMachine.name}
              </h1>
              <p className="mt-1 text-sm text-slate-600">{activeMachine.model}</p>

              <div className="mt-5 rounded-xl bg-orange-50 p-4">
                <h2 className="text-xs font-bold uppercase tracking-wider text-azure-900">
                  Machine Specifications
                </h2>
                <ul className="mt-2.5 space-y-2">
                  {activeMachine.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="h-4 w-4 text-orange-500" aria-hidden="true" />
                      <span>{spec}</span>
                    </li>
                  ))}
                  <li className="flex items-center gap-2 text-sm font-semibold text-azure-900">
                    <CheckCircle2 className="h-4 w-4 text-orange-500" aria-hidden="true" />
                    <span>Working Accuracy: {activeMachine.accuracy}</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={closeMachineModal}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Close
                </button>
                <Link
                  to="/quote"
                  className="rounded-lg bg-orange-500 px-5 py-2 text-sm font-bold text-azure-950 hover:bg-orange-400"
                >
                  Book Capacity
                </Link>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </main>
  );
}
