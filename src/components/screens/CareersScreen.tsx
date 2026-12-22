import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { applicationsClosed, OPEN_CAREERS, getCareerFromPath, isOpenCareer, careerPath, careerEmail, learningJourney } from '../../data/careers';
import { DrawnUnderline, Reveal, RevealGroup, RevealItem, Tilt } from '../../motion/primitives';
import { DURATION, EASE } from '../../motion/tokens';

export function CareersScreen() {
  const role = getCareerFromPath(window.location.pathname);
  if (role && !isOpenCareer(role)) return <ClosedCareersScreen />;
  const activeRoles = role ? OPEN_CAREERS.filter(item => item.id === role.id) : OPEN_CAREERS;
  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-12 pt-2 text-[#131921] sm:px-8 lg:px-10 lg:pb-16 lg:pt-5">
      <a href={role ? '/careers' : '/'} className="inline-flex items-center gap-2 py-2 text-sm font-bold text-slate-600 hover:text-teal-800"><ArrowLeft aria-hidden className="h-4 w-4" />{role ? 'All internships' : 'Home'}</a>
      <section className="pb-4 pt-3 lg:hidden" aria-label="Internship overview">
        <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-teal-800">BuiltbyGSV / Learning studio</p>
        <h1 className="mt-2 text-[clamp(1.75rem,7vw,2.4rem)] font-extrabold leading-[1.08] tracking-tight">{role ? role.title : <>Two ways to <span className="font-serif font-normal italic text-[#087864]">build with us.</span></>}</h1>
        {role && <p className="mt-2 text-sm leading-5 text-slate-600">{role.description}</p>}
        <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-bold"><span className="rounded-full bg-[#F5C748] px-3 py-1.5 font-extrabold">Unpaid internship</span><span className="text-slate-700">6 months · Remote, India</span></p>
        {role && <a href={careerEmail(role)} className="press mt-3 inline-flex w-full justify-center rounded-full bg-[#09121F] px-5 py-3 text-sm font-bold text-white">Apply by email</a>}
      </section>
      <section className="hidden gap-8 py-10 lg:grid lg:grid-cols-[1fr_.9fr] lg:items-center lg:py-16">
        <RevealGroup>
          <RevealItem as="p" className="text-xs font-extrabold uppercase tracking-[.18em] text-teal-800">BuiltbyGSV / Learning studio</RevealItem>
          <RevealItem><h1 className="mt-4 text-[clamp(2.5rem,8vw,4.6rem)] font-extrabold leading-[1.03] tracking-tight">{role ? role.title : <>Two ways to<br/><span className="font-serif font-normal italic text-[#087864]">build with us.</span></>}</h1></RevealItem>
          <RevealItem as="p" className="mt-6 max-w-lg text-base leading-7 text-slate-600">{role ? role.description : 'A place to explore the craft of software and interface design. Choose the desk that speaks to your curiosity.'}</RevealItem>
          <RevealItem className="mt-6 flex flex-wrap gap-2"><span className="rounded-full bg-[#F5C748] px-4 py-2 text-xs font-extrabold">Unpaid internship</span><span className="rounded-full border border-slate-300 px-4 py-2 text-xs font-bold">6 months · Remote, India</span></RevealItem>
          {role && <RevealItem className="mt-7"><a href={careerEmail(role)} className="press inline-flex rounded-full bg-[#09121F] px-6 py-3 text-sm font-bold text-white">Apply by email</a></RevealItem>}
        </RevealGroup>
        <Reveal delay={.12}><OpenWorkbench /></Reveal>
      </section>
      <section aria-label="Internship tracks" className="overflow-hidden rounded-xl border-2 border-[#131921] bg-[#E2F1ED] shadow-[3px_3px_0_#131921] lg:rounded-[1.8rem] lg:shadow-[6px_6px_0_#131921]">
        <header className="flex items-center justify-between border-b-2 border-[#131921] bg-[#09121F] px-4 py-2.5 text-white sm:px-8 lg:py-4"><span className="font-mono text-xs font-bold tracking-widest">THE STUDIO WORKBENCH</span><span className="flex gap-1.5" aria-hidden><i className="h-3 w-3 rounded-full bg-[#F5C748]"/><i className="h-3 w-3 rounded-full bg-[#12B895]"/></span></header>
        <div className={role ? 'grid' : 'grid divide-y-2 divide-[#131921] lg:grid-cols-2 lg:divide-x-2 lg:divide-y-0'}>
          {activeRoles.map((item, index) => (
            <article key={item.id} className="p-3.5 sm:p-6 lg:p-8">
              <div className={`flex items-start justify-between gap-2 ${role ? 'hidden lg:flex' : ''}`}><div><p className="font-mono text-[10px] font-bold uppercase tracking-widest text-teal-800 lg:text-xs">Desk 0{item.id.startsWith('ui') ? '1' : '2'} / {item.focus}</p><h2 className="mt-1 text-lg font-extrabold leading-tight lg:mt-2 lg:text-2xl">{item.title}</h2></div><span aria-hidden className="mt-2 block h-2.5 w-2.5 shrink-0 rounded-full bg-[#F5C748] ring-2 ring-[#131921] lg:h-3 lg:w-3"/></div>
              <div className="hidden lg:block"><DeskArtwork design={item.id.startsWith('ui')} /></div>
              <p className="mt-2 hidden text-sm leading-7 text-slate-700 lg:block">{item.description}</p>
              <p className={`mt-2 text-[11px] font-extrabold text-[#087864] lg:mt-3 lg:text-xs lg:uppercase lg:tracking-wide ${role ? 'hidden lg:block' : ''}`}>6 months · Remote · Unpaid</p>
              {role ? <div className="space-y-3 lg:mt-6 lg:space-y-5"><h3 className="text-lg font-extrabold">What you could explore</h3><ul className="list-disc space-y-1.5 pl-5 text-sm leading-6 lg:space-y-2 lg:leading-7">{item.contributions.map(x=><li key={x}>{x}</li>)}</ul><h3 className="text-lg font-extrabold">What to bring</h3><p className="text-sm leading-7">{item.interests}</p><a href={careerEmail(item)} className="press inline-flex rounded-full bg-[#09121F] px-6 py-3 text-sm font-bold text-white">Apply by email</a></div> : <a className="press mt-2.5 inline-flex rounded-full border-2 lg:mt-6 border-[#131921] bg-white px-5 py-2.5 text-sm font-extrabold hover:bg-[#F5C748] focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-teal-700" href={careerPath(item)}>Explore {index===0 ? 'design' : 'development'} internship</a>}
            </article>
          ))}
        </div>
      </section>
      <Reveal as="section" className="mt-8 border-t border-slate-300 pt-6 lg:mt-14 lg:pt-10">
        <p className="text-xs font-extrabold uppercase tracking-widest text-teal-800">A learning journey</p><h2 className="mt-3 text-3xl font-extrabold">Find your rhythm.</h2>
        <ol className="mt-6 grid gap-5 sm:grid-cols-3">{learningJourney.map(([title,copy],index)=><li key={title} className="border-t-4 border-[#087864] pt-4"><span className="font-mono text-xs font-bold text-teal-800">0{index+1}</span><h3 className="mt-2 font-serif text-2xl italic">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p></li>)}</ol>
        <p className="mt-8 max-w-2xl text-sm leading-7 text-slate-600">These are unpaid learning internships, not paid positions. Start date and expectations are discussed during the application process. Please apply only for an open role using the role-specific email link.</p>
      </Reveal>
    </main>
  );
}

function OpenWorkbench() {
  const reduce = useReducedMotion();
  return <svg aria-hidden viewBox="0 0 460 300" className="mx-auto block w-full max-w-md" fill="none" stroke="#131921" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="231" cy="151" r="141" fill="#E2F1ED" stroke="none"/><circle cx="377" cy="65" r="31" fill="#F5C748" stroke="none"/>
    <rect x="48" y="62" width="364" height="206" rx="12" fill="#131921"/><rect x="42" y="56" width="364" height="206" rx="12" fill="#B4E4D8"/><path d="M42 85h364" strokeWidth="3"/><circle cx="61" cy="71" r="4" fill="#F5C748"/><circle cx="76" cy="71" r="4" fill="white"/><circle cx="91" cy="71" r="4" fill="#12B895"/>
    <path d="M64 215h319M80 215v30m287-30v30M224 99v115" strokeWidth="3"/>
    <motion.g initial={reduce ? false : {opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:reduce?0:.5,delay:reduce?0:.2}}><rect x="83" y="114" width="118" height="82" rx="7" fill="white"/><rect x="95" y="127" width="30" height="54" rx="4" fill="#E2F1ED"/><rect x="135" y="127" width="52" height="19" rx="3" fill="#F5C748"/><path d="M135 155h38m-38 11h46m-46 11h25"/><path d="M141 196v19m-22 0h44"/></motion.g>
    <motion.g initial={reduce ? false : {opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:reduce?0:.5,delay:reduce?0:.35}}><rect x="248" y="114" width="118" height="82" rx="7" fill="#09121F"/><path d="M263 131h15m8 0h37m-60 14h48m-48 14h25m9 0h50m-84 14h58" stroke="#B4E4D8"/><path d="M306 196v19m-22 0h44"/></motion.g>
    <motion.g style={{transformOrigin:'224px 30px'}} initial={reduce?false:{rotate:-27,y:70}} animate={{rotate:reduce?0:[-27,6,0],y:0}} transition={{duration:reduce?0:1.2,ease:EASE.out}}><path d="M180 61l44-31 44 31"/><circle cx="224" cy="30" r="4" fill="#F5C748"/><rect x="169" y="54" width="110" height="35" rx="5" fill="#F5C748"/><text x="224" y="77" textAnchor="middle" fontSize="18" fontWeight="700" fill="#131921" stroke="none">OPEN</text></motion.g>
    <path d="M22 270h414" strokeWidth="3"/>
  </svg>;
}
function DeskArtwork({design}:{design:boolean}) {
  const reduce=useReducedMotion();
  return <svg aria-hidden viewBox="0 0 360 160" className="my-5 block h-auto w-full" fill="none" stroke="#131921" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    <rect x="8" y="14" width="344" height="130" rx="12" fill={design?'#FFF9E2':'#C7E8DF'}/><path d="M22 126h312"/>
    {design ? <><rect x="27" y="28" width="112" height="87" rx="5" fill="white"/><path d="M39 40h83M39 50h28"/><rect x="39" y="59" width="34" height="44" rx="4" fill="#B4E4D8"/><rect x="81" y="59" width="43" height="18" rx="3" fill="#F5C748"/><path d="M82 87h38m-38 9h28"/><motion.g initial={reduce?false:{x:-8,opacity:0}} whileInView={{x:0,opacity:1}} viewport={{once:true}}><rect x="155" y="38" width="55" height="77" rx="8" fill="#131921"/><rect x="159" y="43" width="47" height="67" rx="5" fill="white"/><rect x="165" y="51" width="35" height="20" rx="3" fill="#B4E4D8"/><path d="M165 81h35m-35 7h28"/><rect x="165" y="95" width="35" height="8" rx="3" fill="#F5C748"/></motion.g><rect x="239" y="44" width="72" height="57" rx="4" fill="#F5C748" transform="rotate(7 275 72)"/><path d="M251 57h39m-39 13h31m-39 13h35"/></> : <><rect x="30" y="28" width="190" height="92" rx="6" fill="#09121F"/><path d="M30 46h190" stroke="#B4E4D8"/><circle cx="41" cy="37" r="3" fill="#F5C748" stroke="none"/><circle cx="51" cy="37" r="3" fill="#12B895" stroke="none"/>{[0,1,2,3,4].map(i=><motion.path key={i} d={`M${48+i%2*12} ${60+i*10}h${[90,130,62,112,42][i]}`} stroke={i%2?'#F5C748':'#B4E4D8'} strokeWidth="3" initial={reduce?false:{pathLength:0}} whileInView={{pathLength:1}} viewport={{once:true}} transition={{delay:reduce?0:i*.12,duration:reduce?0:.35}}/>) }<rect x="238" y="48" width="90" height="64" rx="5" fill="white"/><path d="M248 62l4 4 7-8m-11 20 4 4 7-8m-11 20 4 4 7-8" stroke="#087864" strokeWidth="3"/><path d="M266 63h49m-49 16h38m-38 16h45"/></>}
  </svg>;
}

function ClosedCareersScreen() {
  const reduce = useReducedMotion();
  return (
    <main className="mx-auto w-full max-w-6xl px-5 pt-5 text-[#131921] sm:px-8 lg:px-10 lg:pt-8">
      <a href="/careers" className="group inline-flex items-center gap-2 py-2 text-sm font-bold text-slate-600 hover:text-teal-800">
        <ArrowLeft aria-hidden="true" className="nudge-l h-4 w-4" /> Careers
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
