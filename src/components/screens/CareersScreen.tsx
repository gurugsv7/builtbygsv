import { ArrowLeft } from 'lucide-react';
import { applicationsClosed } from '../../data/careers';

export function CareersScreen() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-10 text-[#131921] lg:py-20">
      <a href="/" className="inline-flex items-center gap-2 text-sm font-bold text-slate-600">
        <ArrowLeft className="h-4 w-4" /> Home
      </a>
      <section className="mt-8 rounded-2xl bg-[#E2F1ED] p-7 lg:p-12">
        <p className="text-sm font-bold text-teal-800">Careers at BuiltbyGSV</p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight">Applications are closed</h1>
        <p className="mt-5 max-w-xl leading-7 text-slate-700">{applicationsClosed}</p>
      </section>
    </main>
  );
}
