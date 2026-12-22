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
    <main className="mx-auto w-full max-w-6xl px-5 pb-24 pt-3 text-[#131921] sm:px-8 lg:px-10 lg:pb-16 lg:pt-5">
      <a href={role ? '/careers' : '/'} className="inline-flex items-center gap-2 py-2 text-sm font-bold text-slate-600 hover:text-teal-800"><ArrowLeft aria-hidden className="h-4 w-4" />{role ? 'All internships' : 'Home'}</a>
      <MobileCareers role={role} />
      <section className="hidden gap-8 py-10 lg:grid lg:grid-cols-[1fr_.9fr] lg:items-center lg:py-10">
        <RevealGroup>
          <RevealItem as="p" className="text-xs font-extrabold uppercase tracking-[.18em] text-teal-800">Careers at BuiltbyGSV</RevealItem>
          <RevealItem><h1 className="mt-4 text-[clamp(2.5rem,8vw,4.6rem)] font-extrabold leading-[1.03] tracking-tight">{role ? role.title : <>Explore our<br/><span className="font-serif font-normal italic text-[#087864]">internships.</span></>}</h1></RevealItem>
          <RevealItem as="p" className="mt-6 max-w-lg text-base leading-7 text-slate-600">{role ? role.description : 'Two three-month internships in UI/UX design and software development, open to applicants in India.'}</RevealItem>
          <RevealItem className="mt-6 flex flex-wrap gap-2"><span className="rounded-full bg-[#F5C748] px-4 py-2 text-xs font-extrabold">Unpaid internship</span><span className="rounded-full border border-slate-300 px-4 py-2 text-xs font-bold">3 months · Remote, India</span><span className="rounded-full border border-slate-300 px-4 py-2 text-xs font-bold">9 am–6 pm IST</span></RevealItem>
          {role && <RevealItem className="mt-7"><a href={careerEmail(role)} className="press inline-flex rounded-full bg-[#09121F] px-6 py-3 text-sm font-bold text-white">Apply by email</a></RevealItem>}
        </RevealGroup>
        <Reveal delay={.12}>{role ? <DeskArtwork design={role.id.startsWith('ui')} /> : <OpenWorkbench />}</Reveal>
      </section>
      <section aria-label={role ? "Internship details" : "Available internships"} className="hidden border-t border-[#131921] lg:block">
        <div className={role ? 'grid' : 'grid divide-y divide-[#131921] lg:grid-cols-2 lg:divide-x lg:divide-y-0'}>
          {activeRoles.map((item, index) => (
            <article key={item.id} className="py-3.5 sm:p-6 lg:p-8">
              {!role && <>
                <h2 className="text-lg font-extrabold leading-tight lg:text-2xl">{item.title}</h2>
                <div className="hidden lg:block"><DeskArtwork design={item.id.startsWith('ui')} /></div>
                <p className="mt-2 hidden text-sm leading-7 text-slate-700 lg:block">{item.description}</p>
                <p className="mt-2 text-[11px] font-extrabold text-[#087864] lg:mt-3 lg:text-xs">3 months · Remote · Unpaid · 9 am–6 pm IST</p>
              </>}
              {role ? <div className="space-y-3 lg:space-y-5"><h3 className="text-lg font-extrabold">What you could explore</h3><ul className="list-disc space-y-1.5 pl-5 text-sm leading-6 lg:space-y-2 lg:leading-7">{item.contributions.map(x=><li key={x}>{x}</li>)}</ul><h3 className="text-lg font-extrabold">What to bring</h3><p className="text-sm leading-7">{item.interests}</p></div> : <a className="press mt-2.5 inline-flex rounded-full border-2 lg:mt-6 border-[#131921] bg-white px-5 py-2.5 text-sm font-extrabold hover:bg-[#F5C748] focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-teal-700" href={careerPath(item)}>Explore {index===0 ? 'design' : 'development'} internship</a>}
            </article>
          ))}
        </div>
      </section>
      <Reveal as="section" className="hidden border-t border-slate-300 lg:mt-14 lg:block lg:pt-10">
        <h2 className="text-2xl font-extrabold">Learning focus</h2>
        <ol className="mt-6 grid gap-5 sm:grid-cols-3">{learningJourney.map(([title,copy],index)=><li key={title} className="border-t-4 border-[#087864] pt-4"><span className="font-mono text-xs font-bold text-teal-800">0{index+1}</span><h3 className="mt-2 font-serif text-2xl italic">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p></li>)}</ol>
        <p className="mt-8 max-w-2xl text-sm leading-7 text-slate-600">These are unpaid learning internships, not paid positions. Working hours are 9 am–6 pm IST. Start date, working days and breaks are discussed during the application process. Please apply only for an open role using the role-specific email link.</p>
      </Reveal>
    </main>
  );
}

const mobileSummaries = {
  'ui-ux-design-intern-unpaid': 'Sketch, prototype and refine digital interfaces.',
  'software-development-intern-unpaid': 'Practice coding, debugging and testing software.',
} as const;

function MobileCareers({role}: {role: ReturnType<typeof getCareerFromPath>}) {
  const terms = <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 rounded-2xl border border-[#BBDCD2] bg-[#EAF3EE] p-3 text-[12px] leading-4 text-[#131921]">
    <div><dt className="text-[11px] font-medium text-slate-600">Duration</dt><dd className="mt-0.5 font-extrabold">3 months</dd></div>
    <div><dt className="text-[11px] font-medium text-slate-600">Compensation</dt><dd className="mt-0.5 font-extrabold">Unpaid internship</dd></div>
    <div><dt className="text-[11px] font-medium text-slate-600">Location</dt><dd className="mt-0.5 font-extrabold">Remote, India</dd></div>
    <div><dt className="text-[11px] font-medium text-slate-600">Working hours</dt><dd className="mt-0.5 font-extrabold">9 am–6 pm IST</dd></div>
  </dl>;
  if (role && isOpenCareer(role)) return (
    <div className="lg:hidden">
      <section className="pt-6" aria-label="Internship overview">
        <div className="grid grid-cols-[minmax(0,1fr)_72px] items-end gap-2.5">
          <h1 className="text-[clamp(1.95rem,8.3vw,2.7rem)] font-extrabold leading-[1.06] tracking-[-.035em]">{role.title}</h1>
          <RoleAccent design={role.id.startsWith('ui')} />
        </div>
        <p className="mt-3 text-sm leading-6 text-slate-600">{role.description}</p>
        {terms}
        <a href={careerEmail(role)} className="press mt-4 flex w-full justify-center rounded-xl bg-[#09121F] px-5 py-3.5 text-sm font-extrabold text-white focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-teal-700">Apply by email</a>
        <p className="mt-2.5 text-center text-[11px] leading-4 text-slate-600">Applications go directly to hr@builtbygsv.in</p>
      </section>
      <section className="mt-7 border-t border-slate-300 pt-5" aria-label="Internship details">
        <h2 className="text-xl font-extrabold tracking-tight">What you could explore</h2>
        <ul className="mt-3 border-l-2 border-[#BBDCD2] pl-4 text-sm leading-6 text-slate-700">{role.contributions.map(x=><li key={x} className="relative py-1.5 before:absolute before:-left-[21px] before:top-3.5 before:h-2 before:w-2 before:rounded-full before:bg-[#087864]">{x}</li>)}</ul>
        <div className="mt-6 rounded-2xl border border-[#E7CE83] bg-[#FFF9E2] px-4 py-4"><h2 className="text-lg font-extrabold tracking-tight">What to bring</h2><p className="mt-2 text-sm leading-6 text-slate-700">{role.interests}</p></div>
        <p className="mt-5 text-xs leading-5 text-slate-600">Start date, working days and breaks are discussed during the application process. These are unpaid learning internships, not paid positions.</p>
      </section>
    </div>
  );
  return (
    <div className="lg:hidden">
      <section className="pt-5" aria-label="Internship overview">
        <h1 className="text-[clamp(2rem,8.8vw,2.75rem)] font-extrabold leading-[1.02] tracking-[-.045em]">Explore our<br/><span className="font-serif font-normal italic text-[#087864]">internships.</span></h1>
        <p className="mt-2 text-xs leading-5 text-slate-600">Two openings at BuiltbyGSV.</p>
        {terms}
      </section>
      <section aria-label="Available internships" className="mt-4 space-y-2.5">
        {OPEN_CAREERS.map(item => {
          const design = item.id.startsWith('ui');
          return <a key={item.id} href={careerPath(item)} className={`group block rounded-2xl border p-3 text-[#131921] transition-colors focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${design ? 'border-[#E7CE83] bg-[#FFF9E2] hover:bg-[#FFF0BA]' : 'border-[#9DCBBD] bg-[#DDF1E9] hover:bg-[#C7E8DF]'}`}>
            <div className="grid grid-cols-[minmax(0,1fr)_65px] items-center gap-2">
              <div><h2 className="text-lg font-extrabold leading-[1.15] tracking-tight">{item.title}</h2><p className="mt-1 text-xs leading-[1.4] text-slate-700">{mobileSummaries[item.id]}</p></div>
              <RoleAccent design={design}/>
            </div>
            <span className="mt-1.5 inline-flex border-b-2 border-[#087864] pb-0.5 text-xs font-extrabold text-[#087864]">View role &amp; apply</span>
          </a>;
        })}
      </section>
      <section className="mt-7 border-t border-slate-300 pt-5">
        <h2 className="text-lg font-extrabold tracking-tight">Learning focus</h2>
        <ol className="mt-3 divide-y divide-[#C9DBD5] rounded-xl bg-[#EAF3EE] px-3">{learningJourney.map(([title,copy],index)=><li key={title} className="grid grid-cols-[24px_minmax(0,1fr)] items-start gap-2 py-2.5"><span aria-hidden className="flex h-6 w-6 items-center justify-center rounded-full bg-[#087864] text-[10px] font-bold text-white">{index+1}</span><div><h3 className="text-sm font-extrabold">{title}</h3><p className="mt-0.5 text-xs leading-5 text-slate-600">{copy}</p></div></li>)}</ol>
      </section>
    </div>
  );
}

function RoleAccent({design}: {design:boolean}) {
  return <svg aria-hidden viewBox="0 0 100 100" className="block h-auto w-full" fill="none" stroke="#131921" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
    {design ? <>
      <rect x="10" y="17" width="65" height="65" rx="7" fill="#F5C748" transform="rotate(-7 43 49)"/>
      <rect x="14" y="13" width="65" height="66" rx="6" fill="white"/><path d="M14 24h65"/>
      <rect x="21" y="31" width="23" height="36" rx="3" fill="#B4E4D8"/><rect x="51" y="31" width="21" height="12" rx="2" fill="#F5C748"/><path d="M51 51h20m-20 7h15m-15 7h20"/>
      <rect x="58" y="44" width="31" height="45" rx="6" fill="#09121F"/><rect x="62" y="49" width="23" height="30" rx="3" fill="white"/><rect x="65" y="53" width="17" height="9" rx="2" fill="#B4E4D8"/><path d="M65 68h16m-16 5h12" strokeWidth="1.5"/><path d="M69 84h8" stroke="white"/>
    </> : <>
      <rect x="8" y="20" width="75" height="59" rx="8" fill="#B4E4D8" transform="rotate(-6 45 49)"/><rect x="10" y="15" width="74" height="62" rx="7" fill="#09121F"/><path d="M10 27h74" stroke="#B4E4D8"/><circle cx="19" cy="21" r="2" fill="#F5C748" stroke="none"/><circle cx="26" cy="21" r="2" fill="#12B895" stroke="none"/><path d="M22 38h10m6 0h28M22 46h38m-28 8h28m-28 8h20m-30 7h12" stroke="#B4E4D8"/><path d="M23 46h9m6 16h12" stroke="#F5C748"/>
      <rect x="59" y="53" width="33" height="34" rx="6" fill="white"/><path d="M66 64l3 3 5-6m-8 14 3 3 5-6" stroke="#087864" strokeWidth="2.8"/><path d="M79 65h6m-6 11h6" strokeWidth="1.7"/>
    </>}
  </svg>;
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
