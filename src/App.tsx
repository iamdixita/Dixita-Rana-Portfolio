import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowDown, ArrowUpRight, Check, Download, Menu, MoveRight, X } from 'lucide-react';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, useLocation, Router as WouterRouter } from 'wouter';

const resumeUrl = 'https://drive.google.com/file/d/1SIcmGRutPrtS4i3eZ2BPVs7L88vNsoFz/view?usp=sharing';
const asset = (id: string) =>
  `/assets/${id.startsWith('1-') ? `embedded-${id}` : `embedded-1-${id}`}.jpeg`;

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${delay ? `delay-${delay}` : ''} ${className}`}>{children}</div>;
}

function SectionLabel({ number, children, light = false }: { number: string; children: ReactNode; light?: boolean }) {
  return (
    <div className={`mono flex items-center gap-3 ${light ? 'text-white/75' : 'text-[hsl(var(--muted-foreground))]'}`}>
      <span className={light ? 'text-white' : 'text-[hsl(var(--foreground))]'}>{number}</span>
      <span className={`h-px w-8 ${light ? 'bg-white/40' : 'bg-[hsl(var(--border))]'}`} />
      <span>{children}</span>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [['Work', '#work'], ['About', '#about'], ['Contact', '#contact']];
  return (
    <header className="fixed left-0 right-0 top-0 z-20 border-b border-black/10 bg-[hsl(var(--background))]/90 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-5 md:px-10">
        <a href="#top" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-8 w-8 items-center justify-center bg-[#171716] text-[11px] font-bold tracking-[-.08em] text-[#e9e7df]">DR</span>
          <span className="mono hidden text-[11px] md:block">Dixita Rana / Visual designer</span>
        </a>
        <nav className="hidden items-center gap-9 md:flex" aria-label="Main navigation">
          {links.map(([label, href], i) => <a key={href} href={href} className="mono relative text-[11px] transition-colors hover:text-[#a2754a]">{`0${i + 1}`} <span className="ml-1">{label}</span></a>)}
          <a href={resumeUrl} target="_blank" rel="noreferrer" className="mono flex items-center gap-2 border border-black/20 px-4 py-2 text-[11px] transition-colors hover:bg-[#171716] hover:text-[#e9e7df]">View resume <Download size={12} strokeWidth={1.5} /></a>
        </nav>
        <button aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)} className="flex h-9 w-9 items-center justify-center border border-black/20 md:hidden">
          {open ? <X size={17} /> : <Menu size={17} />}
        </button>
      </div>
      {open && <nav className="border-t border-black/10 bg-[hsl(var(--background))] px-5 py-6 md:hidden">
        {links.map(([label, href], i) => <a key={href} href={href} onClick={() => setOpen(false)} className="mono flex items-center justify-between border-b border-black/10 py-4">{`0${i + 1}`} {label} <ArrowUpRight size={14} /></a>)}
        <a href={resumeUrl} target="_blank" rel="noreferrer" className="mono flex items-center justify-between py-4">View resume <Download size={14} /></a>
      </nav>}
    </header>
  );
}

function HeroVisual() {
  return <Reveal className="hero-visual-wrap relative mx-auto w-full max-w-[480px] lg:mx-0">
    <div className="hero-stage group relative aspect-[.92] w-full overflow-hidden border border-black/15 bg-[#d6d0c4]">
      <div className="hero-stage-grid absolute inset-0" />
      <div className="hero-orbit absolute -right-8 -top-8 z-0 h-32 w-32 rounded-full border border-[#a2754a]/60 md:-right-12 md:-top-12 md:h-44 md:w-44" />
      <div className="hero-stage-panel absolute left-[9%] top-[12%] z-10 h-[68%] w-[78%] border border-black/20 bg-[#171716] p-6 text-[#e9e7df] transition-transform duration-700 group-hover:rotate-[-2deg] group-hover:scale-[1.015] md:p-8">
        <div className="flex items-center justify-between">
          <span className="mono text-[11px] text-white/65">DR / 2025</span>
          <ArrowUpRight size={17} className="text-[#b9986e] transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
        </div>
        <div className="absolute inset-x-6 top-[31%] md:inset-x-8">
          <span className="mono text-[11px] text-white/55">A visual practice for</span>
          <p className="display mt-3 text-5xl leading-[.88] tracking-[-.06em] md:text-7xl">the <em>in-between.</em></p>
        </div>
        <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4 md:inset-x-8 md:bottom-8">
          <div>
            <div className="hero-spectrum mb-3 h-1.5 w-28 md:w-40" />
          <span className="mono text-[11px] text-white/60">UI/UX · WEB · GRAPHICS</span>
          </div>
          <span className="mono text-[11px] text-white/60">01—11</span>
        </div>
      </div>
      <div className="hero-float-card absolute -bottom-5 -left-3 z-20 w-36 rotate-[-6deg] border border-black/15 bg-[#e9e7df] p-4 transition-transform duration-500 group-hover:rotate-[-2deg] md:-bottom-6 md:-left-7">
        <span className="mono block text-[11px] text-black/55">Selected archive</span>
        <span className="display mt-1 block text-4xl text-[#a2754a]">11</span>
        <span className="mono text-[11px]">directions</span>
      </div>
      <div className="absolute bottom-5 right-5 z-20 border border-black/20 bg-[#d6d0c4]/90 px-3 py-2 backdrop-blur-sm transition-colors group-hover:bg-[#a2754a] group-hover:text-[#f1eee7]">
        <span className="mono text-[11px]">Move your cursor</span>
      </div>
    </div>
  </Reveal>;
}

function Hero() {
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5).toFixed(3);
      const y = (event.clientY / window.innerHeight - 0.5).toFixed(3);
      document.documentElement.style.setProperty('--pointer-x', x);
      document.documentElement.style.setProperty('--pointer-y', y);
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, []);
  return (
    <section id="top" className="relative mx-auto max-w-[1440px] px-5 pb-20 pt-[124px] md:px-10 md:pb-32 md:pt-[164px]">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_480px] lg:items-end">
        <div>
          <Reveal><p className="mono mb-8 text-[hsl(var(--muted-foreground))]">Independent designer / India / 2024—25</p></Reveal>
          <Reveal delay={1}><h1 className="display max-w-[980px] text-[clamp(5rem,16vw,14.5rem)] leading-[.72] tracking-[-.075em]">Dixita<br /><em className="ml-[12vw]">Rana</em><span className="text-[#a2754a]">.</span></h1></Reveal>
          <Reveal delay={2} className="mt-12 max-w-[560px]">
            <p className="text-lg font-medium leading-[1.45] text-[hsl(var(--muted-foreground))] md:text-[1.35rem]">A UI/UX and graphics designer shaping clear, tactile identities for the web, the screen, and everything that lives between.</p>
          </Reveal>
          <Reveal delay={3} className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#work" style={{ color: '#e9e7df' }} className="group inline-flex items-center gap-4 bg-[#171716] px-5 py-3 text-[11px] uppercase tracking-[.12em] transition-transform hover:-translate-y-1">Explore selected work <MoveRight size={15} className="transition-transform group-hover:translate-x-1" /></a>
            <a href="#contact" className="mono inline-flex items-center gap-2 border-b border-black/30 pb-1 text-[11px] hover:border-black">Start a conversation <ArrowUpRight size={13} /></a>
          </Reveal>
        </div>
        <HeroVisual />
      </div>
      <div className="mt-24 flex items-center justify-between border-t border-black/15 pt-4">
        <span className="mono text-[11px] text-[hsl(var(--muted-foreground))]">Scroll to wander</span>
        <a href="#about" aria-label="Scroll to about" className="flex h-9 w-9 items-center justify-center rounded-full border border-black/25 transition-transform hover:translate-y-1"><ArrowDown size={15} /></a>
       <span className="mono text-[11px] text-[hsl(var(--muted-foreground))]">01 / 12</span>
      </div>
    </section>
  );
}

function Marquee() {
  return <div className="overflow-hidden border-y border-black/15 bg-[#d9d5ca] py-4"><div className="marquee-track flex w-max"><p className="mono whitespace-nowrap px-4 text-[11px]">UI / UX DESIGN&nbsp;&nbsp; · &nbsp;&nbsp;GRAPHIC SYSTEMS&nbsp;&nbsp; · &nbsp;&nbsp;AI-ASSISTED CREATIVE&nbsp;&nbsp; · &nbsp;&nbsp;WEB EXPERIENCES&nbsp;&nbsp; · &nbsp;&nbsp;LIVE PROJECTS&nbsp;&nbsp; · &nbsp;&nbsp;CREATIVE MANAGEMENT&nbsp;&nbsp; · &nbsp;&nbsp;</p><p aria-hidden className="mono whitespace-nowrap px-4 text-[11px]">UI / UX DESIGN&nbsp;&nbsp; · &nbsp;&nbsp;GRAPHIC SYSTEMS&nbsp;&nbsp; · &nbsp;&nbsp;AI-ASSISTED CREATIVE&nbsp;&nbsp; · &nbsp;&nbsp;WEB EXPERIENCES&nbsp;&nbsp; · &nbsp;&nbsp;LIVE PROJECTS&nbsp;&nbsp; · &nbsp;&nbsp;CREATIVE MANAGEMENT&nbsp;&nbsp; · &nbsp;&nbsp;</p></div></div>;
}

const featured = [
  { id: '38', title: 'Veloré', type: 'Website design', note: 'Editorial commerce / a softer way to shop', className: 'md:col-span-7', frame: 'bg-[#d6d2ce]' },
  { id: '30', title: 'Travel diary', type: 'Mobile app design', note: 'An interface for places that stay with you', className: 'md:col-span-5 md:mt-28', frame: 'bg-[#aca89f]' },
  { id: '43', title: 'Gallery of Cookies', type: 'Catalog design', note: 'A product story built for the scroll', className: 'md:col-span-8 md:ml-[8%]', frame: 'bg-[#d3d1cc]' },
  { id: '44', title: 'Milk & Co.', type: 'Website design', note: 'A warm digital shelf for a small-batch bakery', className: 'md:col-span-4 md:mt-20', frame: 'bg-[#b4c5dc]' },
];

function FeaturedWork() {
  return <section id="work" className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-36">
    <Reveal><div className="flex flex-col justify-between gap-7 md:flex-row md:items-end"><div><SectionLabel number="03">Selected work</SectionLabel><h2 className="display mt-7 max-w-[720px] text-5xl leading-[.92] tracking-[-.045em] md:text-8xl">Work with <em>intent.</em></h2></div><p className="max-w-[280px] text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">A quick edit of live-project thinking before the complete category archive.</p></div></Reveal>
    <Reveal delay={1}><div className="mt-10 flex flex-wrap gap-2 border-y border-black/15 py-4"><span className="mono mr-2 py-2 text-[11px] text-[hsl(var(--muted-foreground))]">Browse archive</span>{[['Websites', '#websites'], ['Cookie website', '#cookie-site'], ['Mobile', '#mobile'], ['Posters', '#posters'], ['Thumbnails', '#thumbnails'], ['Illustration', '#illustration'], ['Logos', '#logos'], ['Catalog', '#catalog']].map(([label, href]) => <a key={href} href={href} className="border border-black/20 px-3 py-2 text-[12px] transition-colors hover:-translate-y-0.5 hover:bg-[#171716] hover:text-[#e9e7df]">{label}</a>)}</div></Reveal>
    <div className="mt-16 grid grid-cols-1 gap-x-7 gap-y-16 md:grid-cols-12 md:gap-y-24">
      {featured.map((item, i) => <Reveal key={item.id} delay={(i % 3) + 1} className={item.className}>
          <a href={`#${item.id === '30' ? 'mobile' : item.id === '43' ? 'catalog' : item.id === '38' || item.id === '44' ? 'websites' : 'work'}`} className="work-card group block">
          <div className={`relative overflow-hidden p-3 md:p-5 ${item.frame}`}><img src={asset(item.id)} alt={`${item.title} ${item.type} project`} className="aspect-[1.52] w-full object-contain transition-transform duration-700" /><span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#171716] text-[#e9e7df] opacity-0 transition-opacity group-hover:opacity-100"><ArrowUpRight size={15} /></span></div>
           <div className="work-meta mt-4 flex items-start justify-between gap-4"><div><h3 className="display text-3xl leading-none">{item.title}</h3><p className="mt-2 text-sm font-medium text-[hsl(var(--muted-foreground))]">{item.note}</p></div><span className="mono pt-1 text-[11px] text-[hsl(var(--muted-foreground))]">{item.type}</span></div>
        </a>
      </Reveal>)}
    </div>
  </section>;
}

const posterIds = ['1-5', '1-20', '1-21', '1-22', '1-27', '1-28', '1-29', '1-26'];
const illustrationIds = ['1-10', '1-12', '1-13', '1-14', '1-15', '1-16', '1-17', '1-18', '1-19', '1-24', '1-36', '1-49', '1-50'];
const logoIds = ['1-6', '1-7', '1-8', '1-9'];
const thumbnailIds = ['1-26', '1-27', '1-28', '1-29'];
const mobileIds = ['1-30', '1-31', '1-32', '1-33', '1-34', '1-35'];
const websiteIds = ['1-38', '1-39', '1-40', '1-41'];
const cookieWebsiteIds = ['1-43', '1-44', '1-45', '1-46', '1-47', '1-48'];
const catalogIds = ['1-37', '1-40', '1-41'];

function ArchiveGallery({ id, number, title, description, items, dark = false, wide = false }: { id: string; number: string; title: string; description: ReactNode; items: string[]; dark?: boolean; wide?: boolean }) {
  return <section id={id} className={`${dark ? 'ink-panel' : ''} px-5 py-24 md:px-10 md:py-32`}>
    <div className="mx-auto max-w-[1440px]">
       <Reveal><div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between"><div><SectionLabel number={number} light={dark}>{title}</SectionLabel><h2 className="display mt-6 max-w-[720px] text-5xl leading-[.95] tracking-[-.04em] md:text-7xl">{description}</h2></div><span className={`mono text-[11px] ${dark ? 'text-white/70' : 'text-[hsl(var(--muted-foreground))]'}`}>{items.length.toString().padStart(2, '0')} pieces / visual archive</span></div></Reveal>
      <div className={`mt-14 grid grid-cols-2 gap-3 md:gap-5 ${wide ? 'md:grid-cols-3' : 'md:grid-cols-4'}`}>
        {items.map((item, i) => <Reveal key={item} delay={(i % 3) + 1}><div className="work-card group">
           <div className={`relative overflow-hidden ${dark ? 'bg-[#262522]' : 'bg-[#d7d4cc]'} ${i === 0 || i === 5 ? 'md:translate-y-8' : ''}`}><img src={asset(item)} alt={`${title} visual ${i + 1}`} loading="lazy" className={`${wide ? 'aspect-[1.22]' : 'aspect-[.76]'} w-full object-contain`} /><span className={`absolute bottom-2 left-2 text-[11px] ${dark ? 'text-white/70' : 'text-black/60'}`}>0{(i + 1).toString()}</span></div>
           <div className={`work-meta mt-3 flex justify-between ${dark ? 'text-white/75' : ''}`}><span className="mono text-[11px]">{title}</span><ArrowUpRight size={14} className="opacity-50 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></div>
        </div></Reveal>)}
      </div>
    </div>
  </section>;
}

function MobileDesign() {
  return <section id="mobile" className="bg-[#c6c1b6] px-5 py-24 md:px-10 md:py-36">
    <div className="mx-auto max-w-[1440px]">
      <Reveal><div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between"><div><SectionLabel number="06">Mobile app design</SectionLabel><h2 className="display mt-6 max-w-[680px] text-5xl leading-[.95] tracking-[-.04em] md:text-7xl">Small <em>screens.</em><br />Clear journeys.</h2></div><p className="max-w-[340px] text-base font-medium leading-relaxed text-black/75">A complete screen set for a travel app that treats discovery like collecting memories.</p></div></Reveal>
      <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-6 md:gap-5">{mobileIds.map((item, i) => <Reveal key={item} delay={(i % 3) + 1}><div className={`mobile-screen overflow-hidden border border-black/15 bg-[#aba79d] p-1 ${i % 2 ? 'md:translate-y-10' : ''}`}><img src={asset(item)} alt={`Mobile app screen ${i + 1}`} loading="lazy" className="w-full" /></div></Reveal>)}</div>
    </div>
  </section>;
}

function WebsiteDesign() {
  return <section id="websites" className="bg-[#d7d4cc] px-5 py-24 md:px-10 md:py-36">
    <div className="mx-auto max-w-[1440px]">
      <Reveal><div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between"><div><SectionLabel number="04">Website design</SectionLabel><h2 className="display mt-6 max-w-[760px] text-5xl leading-[.95] tracking-[-.04em] md:text-7xl">Digital spaces with <em>direction.</em></h2></div><p className="max-w-[340px] text-base font-medium leading-relaxed text-black/75">A focused screen set for Veloré, built around an editorial rhythm and a softer way to shop.</p></div></Reveal>
      <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">{websiteIds.map((item, i) => <Reveal key={item} delay={(i % 3) + 1}><div className="website-screen work-card group overflow-hidden border border-black/10 bg-[#ebe8e1] p-3 md:p-5"><img src={asset(item)} alt={`Veloré website screen ${i + 1}`} loading="lazy" className="w-full object-contain" /><div className="mt-3 flex items-center justify-between"><span className="mono text-[11px]">Veloré website / {String(i + 1).padStart(2, '0')}</span><ArrowUpRight size={14} className="opacity-50 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></div></div></Reveal>)}</div>
    </div>
  </section>;
}

function CookieWebsite() {
  return <section id="cookie-site" className="ink-panel px-5 py-24 md:px-10 md:py-36">
    <div className="mx-auto max-w-[1440px]">
      <Reveal><div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between"><div><SectionLabel number="05" light><span>Website case study</span></SectionLabel><h2 className="display mt-6 max-w-[800px] text-5xl leading-[.95] tracking-[-.04em] md:text-7xl">Gallery of <em>Cookies.</em></h2></div><p className="max-w-[360px] text-base font-medium leading-relaxed text-white/75">One complete cookie brand experience, shown together as a single website system from landing page to product story.</p></div></Reveal>
      <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">{cookieWebsiteIds.map((item, i) => <Reveal key={item} delay={(i % 3) + 1}><div className="website-screen group overflow-hidden border border-white/15 bg-[#262522] p-3 md:p-5"><img src={asset(item)} alt={`Gallery of Cookies website screen ${i + 1}`} loading="lazy" className="w-full object-contain transition-transform duration-700" /><div className="mt-3 flex items-center justify-between text-white/75"><span className="mono text-[11px]">Cookie website / {String(i + 1).padStart(2, '0')}</span><ArrowUpRight size={14} className="opacity-60 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></div></div></Reveal>)}</div>
    </div>
  </section>;
}

function About() {
  const tools = ['Figma', 'Adobe Photoshop', 'Illustrator', 'Canva', 'Framer', 'AI-assisted creative workflows'];
  const skills = ['UI/UX design', 'Graphic design', 'Web design', 'Illustration', 'Branding', 'Creative management', 'Live project delivery'];
  return <section id="about" className="bg-[#ebe8e1] px-5 py-24 md:px-10 md:py-36">
    <div className="mx-auto max-w-[1440px]">
     <Reveal><SectionLabel number="02">About me</SectionLabel></Reveal>
    <div className="mt-12 grid grid-cols-1 gap-14 md:grid-cols-[.8fr_1.2fr] md:gap-24">
      <Reveal><div className="relative max-w-[380px]"><img src={asset('1-25')} alt="Dixita Rana in black and white" loading="lazy" className="w-full grayscale" /><div className="absolute -bottom-8 -right-8 bg-[#a2754a] px-4 py-5 text-[#f1eee7]"><span className="display text-4xl">Hi.</span><span className="mono ml-3 text-[11px]">Nice to meet you</span></div></div></Reveal>
       <Reveal delay={1}><div><h2 className="display max-w-[800px] text-5xl leading-[.95] tracking-[-.045em] md:text-8xl">Design that feels clear, useful, and <em>remembered.</em></h2><p className="mt-10 max-w-[600px] text-base font-medium leading-[1.65] text-[hsl(var(--muted-foreground))]">I am a UI/UX and Graphic Designer focused on creating visually compelling, user-centered experiences. I work across UI/UX, graphic design, web design, AI-driven creative work, live projects, and creative management — balancing a sharp visual point of view with practical delivery.</p><div className="mt-12 grid gap-8 border-t border-black/15 pt-5 sm:grid-cols-2"><div><span className="mono text-[11px] text-[hsl(var(--muted-foreground))]">Education</span><p className="mt-4 text-lg font-semibold">Master in Computer Application</p><p className="mt-1 text-sm font-medium text-[hsl(var(--muted-foreground))]">2025 · 9 SGPA</p></div><div><span className="mono text-[11px] text-[hsl(var(--muted-foreground))]">Key skills</span><div className="mt-4 flex flex-wrap gap-2">{skills.map(skill => <span key={skill} className="border border-black/20 px-3 py-2 text-sm font-medium transition-all hover:-translate-y-0.5 hover:bg-[#171716] hover:text-[#e9e7df]">{skill}</span>)}</div></div></div><div className="mt-8 border-t border-black/15 pt-5"><span className="mono text-[11px] text-[hsl(var(--muted-foreground))]">Design tools</span><div className="mt-4 flex max-w-[700px] flex-wrap gap-2">{tools.map(tool => <span key={tool} className="border border-black/20 px-3 py-2 text-sm font-medium transition-all hover:-translate-y-0.5 hover:bg-[#171716] hover:text-[#e9e7df]">{tool}</span>)}</div></div></div></Reveal>
    </div>
    </div>
  </section>;
}

function Contact() {
  const [sent, setSent] = useState(false);
  return <section id="contact" className="ink-panel relative px-5 py-24 md:px-10 md:py-36">
    <div className="mx-auto max-w-[1440px]">
      <Reveal><SectionLabel number="12" light><span>Open for a good brief</span></SectionLabel></Reveal>
      <div className="mt-12 grid grid-cols-1 gap-16 md:grid-cols-[1.15fr_.85fr] md:gap-24">
        <Reveal><div><h2 className="display max-w-[830px] text-6xl leading-[.84] tracking-[-.05em] md:text-[9rem]">Have a<br /><em>point of view?</em></h2><p className="mt-10 max-w-[420px] text-base leading-relaxed text-white/55">Tell me what you are building, changing, or trying to make people feel. A thoughtful note is a good place to begin.</p><div className="mt-10 flex flex-wrap gap-3"><a href={resumeUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 bg-[#e9e7df] px-5 py-3 text-[11px] uppercase tracking-[.12em] text-[#171716] transition-transform hover:-translate-y-1">View resume <Download size={15} /></a><a href="#top" className="inline-flex items-center gap-3 border border-white/30 px-5 py-3 text-[11px] uppercase tracking-[.12em] text-white transition-colors hover:bg-white/10">Back to top <ArrowUpRight size={15} /></a></div></div></Reveal>
        <Reveal delay={1}><form onSubmit={(event) => { event.preventDefault(); setSent(true); }} className="border-t border-white/20 pt-5"><span className="mono text-[11px] text-white/70">Project note</span>{sent ? <div className="mt-10 border border-white/20 p-6"><Check size={21} className="mb-5 text-[#b9986e]" /><p className="display text-3xl">Thanks for the note.</p><p className="mt-3 text-base leading-relaxed text-white/75">The brief is saved here. Please use the resume link above to continue the conversation directly.</p><button type="button" onClick={() => setSent(false)} className="mono mt-7 border-b border-white/30 pb-1 text-[11px]">Write another note</button></div> : <><label className="mt-8 block text-sm font-medium text-white/75">Your name<input required name="name" className="mt-2 w-full border-b border-white/35 bg-transparent py-3 text-base text-white outline-none transition-colors focus:border-[#b9986e]" /></label><label className="mt-6 block text-sm font-medium text-white/75">What are we making?<textarea required name="brief" rows={4} className="mt-2 w-full resize-none border-b border-white/35 bg-transparent py-3 text-base text-white outline-none transition-colors focus:border-[#b9986e]" /></label><button type="submit" className="group mt-8 inline-flex items-center gap-4 border-b border-white/50 pb-2 text-[12px] uppercase tracking-[.12em] text-white">Save your note <MoveRight size={16} className="transition-transform group-hover:translate-x-1" /></button></>}</form></Reveal>
      </div>
      <div className="mt-24 flex flex-col justify-between gap-3 border-t border-white/15 pt-5 md:flex-row"><span className="mono text-[11px] text-white/65">Dixita Rana / UI·UX + graphics</span><span className="mono text-[11px] text-white/65">Made with attention · 2024—25</span></div>
    </div>
  </section>;
}

function Home() {
  return <main className="portfolio-shell grain"><Header /><Hero /><Marquee /><About /><FeaturedWork /><WebsiteDesign /><CookieWebsite /><MobileDesign /><ArchiveGallery id="posters" number="07" title="Poster design" description={<>Posters built to stop the <em>scroll.</em></>} items={posterIds} /><ArchiveGallery id="thumbnails" number="08" title="Thumbnail design" description={<>Small formats, strong <em>signals.</em></>} items={thumbnailIds} wide /><ArchiveGallery id="illustration" number="09" title="Illustration" description={<>Character, gesture, a little <em>play.</em></>} items={illustrationIds} dark /><ArchiveGallery id="logos" number="10" title="Logo design" description={<>Marks with a point of <em>view.</em></>} items={logoIds} dark wide /><ArchiveGallery id="catalog" number="11" title="Catalog design" description={<>Good things, <em>well placed.</em></>} items={catalogIds} wide /><Contact /></main>;
}

function Router() {
  return <RoutedErrorBoundary><Switch><Route path="/" component={Home} /><Route component={NotFound} /></Switch></RoutedErrorBoundary>;
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return <TooltipProvider><WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}><Router /></WouterRouter><Toaster /></TooltipProvider>;
}

export default App;