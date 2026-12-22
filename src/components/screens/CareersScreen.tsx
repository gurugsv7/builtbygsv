import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { applicationsClosed } from '../../data/careers';
import { DrawnUnderline, Reveal, RevealGroup, RevealItem, Tilt } from '../../motion/primitives';
import { DURATION, EASE } from '../../motion/tokens';

export function CareersScreen() {
  const reduce = useReducedMotion();
  return (
    <main className="mx-auto w-full max-w-6xl px-5 pt-5 text-[#131921] sm:px-8 lg:px-10 lg:pt-8">
      <a href="/" className="group inline-flex items-center gap-2 py-2 text-sm font-bold text-slate-600 hover:text-teal-800">
        <ArrowLeft aria-hidden="true" className="nudge-l h-4 w-4" /> Home
      </a>
      <section className="grid items-center gap-8 pb-12 pt-9 sm:py-16 lg:min-h-[60svh] lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:pb-24">
        <RevealGroup>
          <RevealItem as="p" className="flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-[.16em] text-teal-800">
            <span className="h-0.5 w-7 bg-[#0F8B75]" /> Careers at BuiltbyGSV
          </RevealItem>
          <RevealItem>
            <h1 className="mt-5 text-[clamp(2.5rem,10vw,4rem)] font-extrabold leading-[1.06] tracking-[-.045em] lg:text-[clamp(2.5rem,4.7vw,4.5rem)]">
              Applications<br />are{' '}
              <span className="relative inline-block font-serif font-normal italic text-[#087864]">
                closed
                {reduce ? <span className="absolute inset-x-0 bottom-0 h-1 bg-[#F5C748]" /> : <DrawnUnderline className="-bottom-2 h-3" />}
              </span>
            </h1>
          </RevealItem>
          <RevealItem as="p" className="mt-7 max-w-md text-[15px] leading-7 text-slate-600">
            {applicationsClosed}
          </RevealItem>
          <RevealItem className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-bold">
            <a href="/projects" className="press group inline-flex items-center gap-4 rounded-full bg-[#09121F] py-2 pl-5 pr-2 text-white">
              Explore our work
              <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-400 text-[#09121F]">
                <ArrowRight aria-hidden="true" className="nudge-r h-4 w-4" />
              </span>
            </a>
            <a href="/about" className="group inline-flex items-center gap-1 py-3 text-teal-800">
              <span className="u-link">About us</span><ArrowUpRight aria-hidden="true" className="nudge-ur h-4 w-4" />
            </a>
          </RevealItem>
        </RevealGroup>
        <Reveal delay={0.12} className="mx-auto w-full max-w-[19rem] lg:max-w-none">
          <Tilt max={4}><StudioWindow /></Tilt>
        </Reveal>
      </section>
    </main>
  );
}

function StudioWindow() {
  const reduce = useReducedMotion();
  return (
    <svg aria-hidden="true" viewBox="0 0 460 380" className="block w-full" fill="none" stroke="#101C27" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="236" cy="194" r="175" fill="#E2F1ED" stroke="none" />
      <circle cx="365" cy="83" r="49" fill="#F5C748" stroke="none" />
      {/* Browser frame and sill */}
      <rect x="77" y="74" width="314" height="240" rx="17" fill="#101C27" />
      <rect x="70" y="67" width="314" height="240" rx="17" fill="#B4E4D8" />
      <path d="M70 105V84q0-17 17-17h280q17 0 17 17v21Z" fill="white" />
      {[91, 109, 127].map((x, i) => <circle key={x} cx={x} cy="86" r="5" fill={['#F5C748', '#12B895', 'white'][i]} strokeWidth="2" />)}
      <path d="M340 81l-6 5 6 5m16-10 6 5-6 5m-6-12-4 14" strokeWidth="2.5" />
      <path d="M95 203l63-73m-58 96 29-34m170 96 66-76" stroke="white" strokeWidth="7" opacity=".55" />
      <path d="M26 315h409m-363 13h56m224 0h36" />
      {/* The whole sign pivots around its pin and settles once. */}
      <motion.g style={{ transformOrigin: '230px 130px' }} initial={reduce ? false : { rotate: -13 }}
        animate={{ rotate: reduce ? -5 : [-13, 0, -7, -5] }}
        transition={{ duration: reduce ? 0 : DURATION.draw, ease: EASE.inOut }}>
        <path d="M146 208l84-78 84 78" />
        <circle cx="230" cy="130" r="6" fill="#F5C748" />
        <rect x="128" y="183" width="212" height="91" rx="12" fill="#101C27" />
        <rect x="123" y="177" width="212" height="91" rx="12" fill="white" />
        <rect x="130" y="184" width="198" height="77" rx="7" stroke="#0F8B75" strokeWidth="2" />
        <text x="229" y="238" textAnchor="middle" className="font-serif italic" fontSize="52" fill="#087864" stroke="none">Closed</text>
      </motion.g>
      {/* Desk plant */}
      <path d="M83 272Q80 228 43 227Q43 262 83 272Z" fill="#12B895" />
      <path d="M82 269Q58 228 87 202Q110 232 82 269Z" fill="#087864" />
      <path d="M82 274Q90 237 122 243Q117 270 82 274Z" fill="#12B895" />
      <path d="M56 274h53l-7 40H63Z" fill="#F5C748" />
      <rect x="52" y="269" width="61" height="11" rx="3" fill="#FFE18A" />
      <path d="M394 171q3 19 19 21-16 3-19 21-3-18-19-21 16-2 19-21Z" fill="#F5C748" />
      <path d="M41 124v20m-10-10h20m365 12v12m-6-6h12" stroke="#087864" />
    </svg>
  );
}
