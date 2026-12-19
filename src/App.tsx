import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Instagram,
  Package,
  Palette,
  Sparkles,
  X,
  Check,
  Download,
  Menu,
  Mail,
  Phone,
  MoveRight,
  Play,
} from "lucide-react";
import { ErrorBoundary } from "@/components/error-boundary";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Route, Switch, useLocation, Router as WouterRouter } from "wouter";

const resumeUrl =
  "https://drive.google.com/file/d/1SIcmGRutPrtS4i3eZ2BPVs7L88vNsoZf/view?usp=sharing";
const asset = (id: string) =>
  `/assets/${id.startsWith("1-") ? `embedded-${id}` : `embedded-1-${id}`}.jpeg`;

const cookissAsset = (id: string) => `/assets/${id}.jpeg`;

const catalogAsset = (id: string) => `/assets/${id}`;

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${delay ? `delay-${delay}` : ""} ${className}`}
    >
      {children}
    </div>
  );
}

function SectionLabel({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <div
      className={`mono flex items-center !text-2xl gap-3 ${light ? "text-white/75" : "text-[hsl(var(--muted-foreground))]"}`}
    >
      <span>{children}</span>
    </div>
  );
}

function BackToFeatured({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={`flex items-center justify-end border-t pt-4 ${dark ? "border-white/10" : "border-black/10"}`}
    >
      <a
        href="#work"
        aria-label="Back to featured work"
        className={`mono group inline-flex items-center gap-2 text-[10px] transition-colors ${dark ? "!text-white/65 hover:text-white" : "text-black/65 hover:text-black"}`}
      >
        <ChevronLeft
          size={13}
          className="transition-transform duration-300 group-hover:-translate-x-1"
        />
        Back to featured
      </a>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    ["Work", "#work"],
    ["About", "#about"],
    ["Contact", "#contact"],
  ];
  return (
    <header className="fixed left-0 right-0 top-0 z-20 border-b border-black/10 bg-[hsl(var(--background))]/90 backdrop-blur-md">
      <div className="relative mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-5 md:px-10">
        {" "}
        <a
          href="#top"
          className="group flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          {" "}
          <span className="hidden md:block font-display text-xl !font-black transition-all duration-300 group-hover:text-[#a2754a]">
            {" "}
            DR{" "}
          </span>{" "}
        </a>{" "}
        {/* Center navigation */}
        <nav
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 md:flex"
          aria-label="Main navigation"
        >
          {" "}
          {links.map(([label, href], i) => (
            <a
              key={href}
              href={href}
              className="mono relative !text-[12 px] transition-colors duration-300 text-[#171716] hover:!text-[#a2754a]"
            >
              <span className="ml-1">{label}</span>{" "}
            </a>
          ))}
        </nav>{" "}
        {/* Resume button */}{" "}
        <a
          href={resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="mono ml-auto hidden items-center gap-2 border border-black/20 px-4 py-2 text-[11px] text-[#171716] transition-colors duration-300 hover:!border-[#171716] hover:!bg-[#171716] hover:!text-[#e9e7df] md:flex"
        >
          {" "}
          View resume <Download size={12} strokeWidth={1.5} />{" "}
        </a>{" "}
        {/* Mobile menu */}{" "}
        <button
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
          className="flex h-9 w-9 items-center justify-center border border-black/20 md:hidden"
        >
          {" "}
          {open ? <X size={17} /> : <Menu size={17} />}{" "}
        </button>{" "}
      </div>{" "}
      {/* Mobile navigation */}{" "}
      {open && (
        <nav className="border-t border-black/10 bg-[hsl(var(--background))] px-5 py-6 md:hidden">
          {" "}
          {links.map(([label, href], i) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="mono flex items-center justify-between border-b border-black/10 py-4"
            >
              {label} <ArrowUpRight size={14} />{" "}
            </a>
          ))}{" "}
          <a
            href={resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="mono flex items-center justify-between py-4"
          >
            {" "}
            View resume <Download size={14} />{" "}
          </a>{" "}
        </nav>
      )}{" "}
    </header>
  );
}

function Hero() {
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5).toFixed(3);
      const y = (event.clientY / window.innerHeight - 0.5).toFixed(3);

      document.documentElement.style.setProperty("--pointer-x", x);
      document.documentElement.style.setProperty("--pointer-y", y);
    };

    window.addEventListener("pointermove", onMove);

    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section
      id="top"
      className="relative mx-auto min-h-screen max-w-[1440px] overflow-hidden px-5 pb-8 pt-[100px] md:px-10 md:pt-[120px]"
    >
      {/* ───────────────── TOP BAR ───────────────── */}

      <div className="flex items-center justify-center border-b border-black/15 pb-5 text-center">
        <span className="mono hidden !text-[12px] uppercase tracking-[.2em] text-[hsl(var(--muted-foreground))] md:block">
          Graphic Design · UI/UX · Video Editing · Branding · Content Creation ·
          Motion Visuals
        </span>
      </div>

      {/* ───────────────── HERO CONTENT ───────────────── */}

      <div className="relative grid min-h-[620px] grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-20">
        {/* LEFT SIDE */}

        <div className="relative">
          <Reveal>
            <div className="absolute left-0 top-[-40px] hidden md:block">
              <div className="flex items-center gap-3">
                {/* <span className="mono text-[12px] font-bold">01</span> */}
                <span className="h-px w-10 bg-black/30" />
                <span className="mono text-[10px] uppercase tracking-[.2em] text-[hsl(var(--muted-foreground))]">
                  Independent Creative Designer
                </span>
              </div>
            </div>
          </Reveal>

          {/* NAME */}

          <div className="relative mt-10 md:ml-[8%] md:mt-0">
            <div className="pointer-events-none absolute -right-4 -top-12 z-0 h-[170px] w-[340px] rotate-[-22deg] rounded-[50%] border border-[#a2754a]/60 md:-right-2 md:-top-16 md:h-[210px] md:w-[470px]" />

            <div className="absolute right-[3%] top-[12%] z-10 text-2xl text-[#a2754a] md:text-3xl">
              ✦
            </div>

            <Reveal delay={1}>
              <h1 className="display relative z-10 text-[clamp(4.5rem,13vw,12rem)] font-bold uppercase leading-[.72] tracking-[-.075em]">
                <span className="block text-[#171716]">Dixita</span>
                <span className="ml-[10vw] block text-[#a2754a]">
                  Rana<span>.</span>
                </span>
              </h1>
            </Reveal>

            <div className="pointer-events-none absolute -bottom-10 left-[5%] z-0 h-[90px] w-[340px] rotate-[-10deg] rounded-[50%] border-t border-[#a2754a]/50 md:-bottom-14 md:h-[130px] md:w-[500px]" />
          </div>

          {/* MOBILE DESCRIPTION */}

          <Reveal delay={2} className="mt-16 md:hidden">
            <div className="max-w-[500px]">
              <p className="mb-4 text-[13px] font-medium uppercase tracking-[.15em] text-[#a2754a]">
                Multidisciplinary Visual Designer
              </p>

              <p className="text-xl font-medium leading-[1.3]">
                From building memorable brand identities to crafting seamless
                digital experiences and compelling video content, I turn
                creative ideas into visuals that make an impact.
              </p>
            </div>
          </Reveal>
        </div>

        {/* RIGHT SIDE */}

        <Reveal delay={2} className="relative z-10 lg:pt-20">
          <div className="max-w-[400px]">
            <p className="mono mb-5 !text-[18px] uppercase tracking-[.16em] font-bold text-[#a2754a]">
              Multidisciplinary Visual Designer
            </p>

            <p className="text-xl font-medium leading-[1.35] tracking-[-.02em] md:text-2xl">
              I create distinctive brand identities, intuitive digital
              experiences, and compelling visual stories through graphic design,
              UI/UX, and video editing — transforming ideas into visuals that
              capture attention and leave a lasting impression.
            </p>

            <a
              href="#work"
              className="mono mt-9 inline-flex items-center gap-3 border-b border-[#a2754a] pb-2 text-[11px] font-bold tracking-[.16em] transition-all duration-300 hover:gap-5 hover:text-[#a2754a]"
            >
              EXPLORE MY WORK
              <ArrowUpRight size={15} strokeWidth={1.5} />
            </a>
          </div>
        </Reveal>
      </div>

      {/* ───────────────── BOTTOM BAR ───────────────── */}

      <div className="mt-1 flex items-center justify-between border-t border-black/15 pt-4">
        <span className="mono text-[11px] text-[hsl(var(--muted-foreground))]">
          Scroll to explore
        </span>

        <a
          href="#about"
          aria-label="Scroll to about"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-black/25 transition-transform hover:translate-y-1"
        >
          <ArrowDown size={15} />
        </a>
      </div>
    </section>
  );
}

function Marquee() {
  return (
    <div className="overflow-hidden border-y border-black/15 bg-[#d9d5ca] py-4">
      <div className="marquee-track flex w-max">
        <p className="mono whitespace-nowrap px-4 text-[11px]">
          UI / UX DESIGN&nbsp;&nbsp; · &nbsp;&nbsp;GRAPHIC SYSTEMS&nbsp;&nbsp; ·
          &nbsp;&nbsp;AI-ASSISTED CREATIVE&nbsp;&nbsp; · &nbsp;&nbsp;VIDEO
          EDITING&nbsp;&nbsp; · &nbsp;&nbsp;WEB EXPERIENCES&nbsp;&nbsp; ·
          &nbsp;&nbsp;LIVE PROJECTS&nbsp;&nbsp; · &nbsp;&nbsp;CONTENT
          CREATION&nbsp;&nbsp; ·
        </p>
        <p aria-hidden className="mono whitespace-nowrap px-4 text-[11px]">
          UI / UX DESIGN&nbsp;&nbsp; · &nbsp;&nbsp;GRAPHIC SYSTEMS&nbsp;&nbsp; ·
          &nbsp;&nbsp;AI-ASSISTED CREATIVE&nbsp;&nbsp; · &nbsp;&nbsp;VIDEO
          EDITING&nbsp;&nbsp; · &nbsp;&nbsp;WEB EXPERIENCES&nbsp;&nbsp; ·
          &nbsp;&nbsp;LIVE PROJECTS&nbsp;&nbsp; · &nbsp;&nbsp;CONTENT
          CREATION&nbsp;&nbsp; ·{" "}
        </p>
      </div>
    </div>
  );
}

const featured = [
  {
    id: "76",
    title: "ixa",
    type: "Website design",
    note: "A refined skincare storefront focused on intentional, minimalist beauty",
    className: "md:col-span-7",
    frame: "bg-[#e8e6e3]",
  },
  {
    id: "77",
    title: "Travel diary",
    type: "Mobile app design",
    note: "A thoughtful mobile experience for discovering and planning journeys",
    className: "md:col-span-5 md:mt-28",
    frame: "bg-[#aca89f]",
  },
  {
    id: "78",
    title: "COOKISS",
    type: "Branding & social campaign",
    note: "A playful bakery identity translated into a bold visual campaign",
    className: "md:col-span-8 md:ml-[8%]",
    frame: "bg-[#d3d1cc]",
  },
  {
    id: "79",
    title: "Poster Studies",
    type: "Poster design",
    note: "Graphic compositions exploring typography, imagery, and art direction",
    className: "md:col-span-4 md:mt-20",
    frame: "bg-[#b4c5dc]",
  },
];

function FeaturedWork() {
  return (
    <section
      id="work"
      className="relative mx-auto max-w-[1440px] overflow-hidden px-5 md:px-10 md:py-36"
    >
      {/* subtle background accent */}
      <div className="pointer-events-none absolute -right-32 top-20 h-72 w-72 rounded-full" />

      {/* Header */}
      <Reveal>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-[760px]">
            <h2 className="display text-5xl leading-[.9] tracking-[-.045em] md:text-8xl">
              Work with{" "}
              <em className="not-italic text-[hsl(var(--muted-foreground))]">
                intent.
              </em>
            </h2>
          </div>
          <p className="max-w-[260px] text-sm leading-relaxed text-[hsl(var(--muted-foreground))] md:pb-2">
            A quick edit of live-project thinking before the complete category
            archive.
          </p>
        </div>
      </Reveal>

      {/* Filter / Archive bar */}
      <Reveal delay={1}>
        <div className="mt-12 flex flex-wrap items-center gap-2 border-y border-black/10 py-4">
          <span className="mono mr-3 text-[11px] uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
            Browse archive
          </span>
          {[
            ["Posters", "#posters"],
            ["Websites", "#websites"],
            ["Videos", "#videos"],
            ["Thumbnails", "#thumbnails"],
            ["Mobile", "#mobile"],
            ["Branding", "#cookiss"],
            ["Logos", "#logos"],
            // ["Illustration", "#illustration"],
            ["Catalog", "#catalog"],
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="group relative overflow-hidden border border-black/15 px-3.5 py-2 text-[12px] transition-all duration-300 hover:border-transparent hover:!bg-[#171716] hover:!text-[#e9e7df]"
            >
              <span className="relative z-10">{label}</span>
            </a>
          ))}
        </div>
      </Reveal>

      {/* Featured grid */}
      <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-20 md:grid-cols-12 md:gap-y-28">
        {featured.map((item, i) => (
          <Reveal key={item.id} delay={(i % 3) + 1} className={item.className}>
            <a
              href={
                item.id === "76"
                  ? "#websites"
                  : item.id === "77"
                    ? "#mobile"
                    : item.id === "78"
                      ? "#cookiss"
                      : "#posters"
              }
              className="work-card group relative block"
            >
              {/* Image frame */}
              <div
                className={`relative overflow-hidden ${item.frame} transition-shadow duration-500 group-hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.18)]`}
              >
                <img
                  src={asset(item.id)}
                  alt={`${item.title} ${item.type} project`}
                  className="w-full scale-100 object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />

                {/* Soft gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Floating action button */}
                <span className="absolute right-4 top-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-[#171716] text-[#e9e7df] opacity-0 shadow-lg transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight size={16} strokeWidth={1.75} />
                </span>

                {/* Project number badge */}
                <span className="absolute bottom-4 left-4 mono text-[11px] text-black/40 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  0{i + 1}
                </span>
              </div>

              {/* Meta */}
              <div className="work-meta mt-5 flex items-start justify-between gap-5">
                <div className="min-w-0 flex-1">
                  <h3 className="display text-[1.85rem] leading-none tracking-tight transition-colors duration-300 group-hover:text-[#171716] md:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 max-w-[340px] text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
                    {item.note}
                  </p>
                </div>

                <span className="mono shrink-0 pt-1.5 text-[11px] uppercase tracking-wide text-[hsl(var(--muted-foreground))] transition-colors duration-300 group-hover:text-[#171716]">
                  {item.type}
                </span>
              </div>

              {/* Subtle underline that grows on hover */}
              <div className="mt-4 h-px w-0 bg-[#171716] transition-all duration-500 group-hover:w-16" />
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const posterIds = [
  "poster-01.jpeg",
  "poster-02.jpeg",
  "poster-03.jpeg",
  "poster-04.jpeg",
  "poster-05.jpeg",
  "poster-06.jpeg",
];
const illustrationIds = [
  "1-10",
  "1-12",
  "1-13",
  "1-14",
  "1-15",
  "1-16",
  "1-17",
  "1-18",
  "1-19",
  "1-24",
  "1-36",
  "1-49",
  "1-50",
];
const taskManagementIds = ["1-51", "1-52", "1-53", "1-54", "1-55"];
const logoIds = [
  "logo-01.jpeg",
  "logo-02.jpeg",
  "logo-03.jpeg",
  "logo-04.jpeg",
  "logo-05.jpeg",
  "logo-06.jpeg",
];
const thumbnailIds = ["thumbnail-01.jpeg", "thumbnail-02.jpeg"];

const videoProjects = [
  {
    title: "Brand Story",
    category: "Motion · Branding",
    poster: "/assets/v1.png",
    src: "/assets/Silvéra.mp4",
  },
  {
    title: "Digital Content",
    category: "Reels · Social",
    poster: "/assets/thumbnail-01.jpeg",
    src: "/assets/starboy.mp4",
  },
  {
    title: "Editorial Edit",
    category: "Film · Storytelling",
    poster: "/assets/thumbnail-02.jpeg",
    src: "",
  },
];
const mobileIds = ["1-30", "1-35", "1-31", "1-32", "1-33", "1-34"];
const catalogIds = [
  "catalog-01.jpeg",
  "catalog-02.jpeg",
  "catalog-03.jpeg",
  "catalog-04.jpeg",
  "catalog-05.jpeg",
  "catalog-06.jpeg",
  "catalog-07.jpeg",
  "catalog-08.jpeg",
];

const websiteProjects = [
  {
    id: "velore",
    number: "01",
    name: "VELORÉ",
    category: "Elegant Women’s Fashion",
    cover: "1-58",
    description:
      "A refined fashion e-commerce experience created for women’s fashion, combining an editorial visual style with a clean and intuitive shopping journey.",

    short:
      "Elegant layouts, confident typography, and a premium visual direction designed to make the products feel aspirational and effortless.",

    screens: ["1-60", "1-61", "1-62", "1-63"],
  },
  {
    id: "cookiss",
    name: "COOKISS",
    category: "Cookies & Bakery",
    cover: "1-57",
    description:
      "A playful bakery website designed to make handcrafted cookies feel warm, delicious, and visually irresistible while keeping the experience simple to explore.",

    short:
      "A fun mix of expressive visuals, friendly typography, and product-focused layouts built around the personality of the brand.",

    screens: ["1-67", "1-64", "1-66", "1-65"],
  },
  {
    id: "ixa",
    name: "IXA",
    category: "Premium Skincare",
    cover: "1-56",
    description:
      "A premium skincare experience built around simplicity, trust, and a calm visual language that lets the products and ingredients take center stage.",

    short:
      "Minimal layouts, soft visual hierarchy, and clean product storytelling create a modern and elevated skincare experience.",

    screens: ["1-68", "1-69", "1-71", "1-70"],
  },
  {
    id: "bella-rose",
    name: "BELLA ROSÉ",
    category: "Women’s Bags & Heels",
    cover: "1-59",
    description:
      "A sophisticated fashion storefront focused on women’s bags and heels, bringing together luxury-inspired visuals with a polished shopping experience.",

    short:
      "A feminine and editorial direction using refined spacing, strong imagery, and elegant product presentation to create a premium feel.",

    screens: ["1-72", "1-73", "1-74", "1-75"],
  },
];

const cookissCampaign = {
  id: "cookiss",
  name: "COOKISS",
  title: "Made With Love",
  category: "Bakery Branding & Social Media Campaign",

  description:
    "A playful visual campaign created for COOKISS, translating the warmth of a bakery into a bold and recognizable social media identity. The direction combines rich red, creamy yellow, soft pistachio, expressive typography, food photography, and playful compositions.",

  role: "Branding · Art Direction · Graphic Design · Social Media",

  palette: [
    {
      name: "Bakery Red",
      hex: "#9F272B",
      className: "bg-[#9F272B]",
    },
    {
      name: "Cream",
      hex: "#FFF3B0",
      className: "bg-[#FFF3B0]",
    },
    {
      name: "Pistachio",
      hex: "#D2D19A",
      className: "bg-[#D2D19A]",
    },
    {
      name: "Deep Brown",
      hex: "#5C1719",
      className: "bg-[#5C1719]",
    },
  ],

  posts: [
    {
      id: "01",
      title: "Cup Cake",
      type: "Product Feature",
      image: "cookiss-01",
    },
    {
      id: "02",
      title: "Bread Day",
      type: "Campaign Promotion",
      image: "cookiss-02",
    },
    {
      id: "03",
      title: "Coffee Free",
      type: "Promotional Campaign",
      image: "cookiss-03",
    },
    {
      id: "04",
      title: "Croissant",
      type: "Product Feature",
      image: "cookiss-04",
    },
    {
      id: "05",
      title: "Cinnamon",
      type: "Product Feature",
      image: "cookiss-05",
    },
    {
      id: "06",
      title: "Cherry Pie",
      type: "Product Promotion",
      image: "cookiss-06",
    },
  ],
};

function PosterShowcase() {
  return (
    <section
      id="posters"
      className="overflow-hidden bg-[#171716] px-5 py-28 text-[#e9e7df] md:px-10 md:py-40"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mono flex items-center gap-3 !text-[22px] uppercase tracking-[.2em] text-white/70">
          {/* <span className="text-[#a2754a]">07</span> */}
          Poster design
        </div>
        <BackToFeatured dark />

        {/* Header */}
        <Reveal>
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
            <div>
              <h2 className="display mt-6 max-w-[720px] text-5xl leading-[.9] tracking-[-.045em] md:text-7xl">
                Designed to
                <br />
                <em className="font-normal text-white/45">stop the frame.</em>
              </h2>
            </div>

            <div className="max-w-[260px]">
              <p className="mono text-[10px] leading-[1.8] text-white/40">
                A collection of visual studies exploring composition,
                typography, imagery and art direction.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Cinematic Gallery */}
        <div className="mt-28 md:mt-36 space-y-28 md:space-y-40">
          {/* 01 — Monumental centered */}
          <Reveal delay={1}>
            <div className="group relative mx-auto max-w-[880px]">
              <div className="mb-5 flex items-center justify-between">
                <span className="mono text-[8px] uppercase tracking-[.2em] text-white/25">
                  01 — Scene
                </span>
                <span className="mono text-[8px] text-white/20">2025</span>
              </div>

              <div className="relative overflow-hidden bg-[#1f1e1c]">
                {/* film frame */}
                <div className="pointer-events-none absolute inset-0 z-20 border border-white/[0.07]" />
                <div className="pointer-events-none absolute inset-[6px] z-20 border border-white/[0.04]" />

                <img
                  src={`/assets/${posterIds[0]}`}
                  alt="Poster design 1"
                  loading="lazy"
                  className="block h-auto max-h-[820px] w-full object-contain transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
                />

                {/* soft cinematic light */}
                <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/20 via-transparent to-black/10 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4">
                <span className="mono text-[8px] uppercase tracking-[.16em] text-white/30">
                  Graphic design · Art direction
                </span>
                <ArrowUpRight
                  size={14}
                  strokeWidth={1.2}
                  className="text-white/25 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#a2754a]"
                />
              </div>
            </div>
          </Reveal>

          {/* 02 + 03 — Offset dual (cinematic tension) */}
          <Reveal delay={2}>
            <div className="grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-8 items-start">
              {/* Left - smaller, higher */}
              <div className="group relative md:col-span-5 md:mt-12">
                <div className="mb-4 flex items-center justify-between">
                  <span className="mono text-[8px] uppercase tracking-[.2em] text-white/25">
                    02
                  </span>
                  <span className="mono text-[8px] text-white/20">2025</span>
                </div>

                <div className="relative overflow-hidden bg-[#1f1e1c]">
                  <div className="pointer-events-none absolute inset-0 z-20 border border-white/[0.07]" />
                  <img
                    src={`/assets/${posterIds[1]}`}
                    alt="Poster design 2"
                    loading="lazy"
                    className="block h-auto max-h-[620px] w-full object-contain transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 z-10 bg-black/0 transition-all duration-700 group-hover:bg-black/[0.12]" />
                </div>

                <div className="mt-4 border-t border-white/[0.08] pt-3">
                  <span className="mono text-[8px] uppercase tracking-[.16em] text-white/25">
                    Graphic design · Art direction
                  </span>
                </div>
              </div>

              {/* Right - larger, lower */}
              <div className="group relative md:col-span-6 md:col-start-7">
                <div className="mb-4 flex items-center justify-between">
                  <span className="mono text-[8px] uppercase tracking-[.2em] text-white/25">
                    03
                  </span>
                  <span className="mono text-[8px] text-white/20">2025</span>
                </div>

                <div className="relative overflow-hidden bg-[#1f1e1c]">
                  <div className="pointer-events-none absolute inset-0 z-20 border border-white/[0.07]" />
                  <img
                    src={`/assets/${posterIds[2]}`}
                    alt="Poster design 3"
                    loading="lazy"
                    className="block h-auto max-h-[720px] w-full object-contain transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
                  />
                  <div className="pointer-events-none absolute inset-0 z-10 bg-black/0 transition-all duration-700 group-hover:bg-black/[0.12]" />
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-3">
                  <span className="mono text-[8px] uppercase tracking-[.16em] text-white/25">
                    Graphic design · Art direction
                  </span>
                  <ArrowUpRight
                    size={13}
                    strokeWidth={1}
                    className="text-white/25 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#a2754a]"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {/* 04 — Full impact, slightly off-center */}
          <Reveal delay={1}>
            <div className="group relative mx-auto max-w-[780px] md:ml-[6%]">
              <div className="mb-5 flex items-center justify-between">
                <span className="mono text-[8px] uppercase tracking-[.2em] text-white/25">
                  Feature
                </span>
              </div>

              <div className="relative overflow-hidden bg-[#1f1e1c]">
                <div className="pointer-events-none absolute inset-0 z-20 border border-white/[0.07]" />
                <div className="pointer-events-none absolute inset-[5px] z-20 border border-white/[0.035]" />

                <img
                  src={`/assets/${posterIds[3]}`}
                  alt="Poster design 4"
                  loading="lazy"
                  className="block h-auto max-h-[900px] w-full object-contain transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.022]"
                />

                <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-transparent via-transparent to-black/25 opacity-60 transition-opacity duration-700 group-hover:opacity-90" />
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4">
                <span className="mono text-[8px] uppercase tracking-[.16em] text-white/30">
                  Graphic design · Art direction
                </span>
                <ArrowUpRight
                  size={14}
                  strokeWidth={1.2}
                  className="text-white/25 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#a2754a]"
                />
              </div>
            </div>
          </Reveal>

          {/* 05 + 06 — Final dual with strong asymmetry */}
          <Reveal delay={2}>
            <div className="grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-10 items-end">
              {/* Left - larger */}
              <div className="group relative md:col-span-7">
                <div className="mb-4 flex items-center justify-between">
                  <span className="mono text-[8px] uppercase tracking-[.2em] text-white/25">
                    05
                  </span>
                  <span className="mono text-[8px] text-white/20">2025</span>
                </div>

                <div className="relative overflow-hidden bg-[#1f1e1c]">
                  <div className="pointer-events-none absolute inset-0 z-20 border border-white/[0.07]" />
                  <img
                    src={`/assets/${posterIds[4]}`}
                    alt="Poster design 5"
                    loading="lazy"
                    className="block h-auto max-h-[730px] w-full object-contain transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
                  />
                  <div className="pointer-events-none absolute inset-0 z-10 bg-black/0 transition-all duration-700 group-hover:bg-black/[0.1]" />
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-3">
                  <span className="mono text-[8px] uppercase tracking-[.16em] text-white/25">
                    Graphic design · Art direction
                  </span>
                  <ArrowUpRight
                    size={13}
                    strokeWidth={1}
                    className="text-white/25 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#a2754a]"
                  />
                </div>
              </div>

              {/* Right - smaller, pushed down */}
              <div className="group relative md:col-span-4 md:col-start-9 md:mb-16">
                <div className="mb-4 flex items-center justify-between">
                  <span className="mono text-[8px] uppercase tracking-[.2em] text-white/25">
                    06
                  </span>
                  <span className="mono text-[8px] text-white/20">2025</span>
                </div>

                <div className="relative overflow-hidden bg-[#1f1e1c]">
                  <div className="pointer-events-none absolute inset-0 z-20 border border-white/[0.07]" />
                  <img
                    src={`/assets/${posterIds[5]}`}
                    alt="Poster design 6"
                    loading="lazy"
                    className="block h-auto max-h-[540px] w-full object-contain transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 z-10 bg-black/0 transition-all duration-700 group-hover:bg-black/[0.12]" />
                </div>

                <div className="mt-4 border-t border-white/[0.08] pt-3">
                  <span className="mono text-[8px] uppercase tracking-[.16em] text-white/25">
                    Graphic design · Art direction
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-8">
          <BackToFeatured dark />
        </div>
      </div>
    </section>
  );
}

function WebsitePreview({
  project,
}: {
  project: (typeof websiteProjects)[number];
}) {
  const previewScreens = [project.cover, ...project.screens.slice(0, 4)];

  const [activeScreen, setActiveScreen] = useState(project.cover);

  return (
    <div className="group relative">
      {/* =================================================
          LARGE LAPTOP
      ================================================= */}

      <div className="relative mx-auto max-w-[900px]">
        <div className="relative overflow-hidden rounded-[10px] border-[5px] border-[#242422] bg-[#111] shadow-[0_30px_80px_rgba(0,0,0,0.22)]">
          <img
            key={activeScreen}
            src={asset(activeScreen)}
            alt={`${project.name} website preview`}
            className="block w-full transition-opacity duration-300"
          />

          {/* Reflection */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-40" />
        </div>

        {/* Laptop base */}
        <div className="relative mx-auto h-3 w-[104%] -translate-x-[2%] rounded-b-[8px] bg-gradient-to-b from-[#777] via-[#aaa] to-[#666] shadow-[0_15px_25px_rgba(0,0,0,0.18)]">
          <div className="absolute left-1/2 top-0 h-1 w-24 -translate-x-1/2 rounded-b-full bg-black/20" />
        </div>

        {/* Shadow */}
        <div className="mx-auto h-4 w-[75%] rounded-[50%] bg-black/15 blur-xl" />
      </div>

      {/* =================================================
          SMALL SCREEN SLIDES
      ================================================= */}

      <div className="mt-7">
        <div className="grid grid-cols-4 gap-3 md:grid-cols-5">
          {previewScreens.map((screen, i) => {
            const isActive = activeScreen === screen;

            return (
              <button
                key={`${screen}-${i}`}
                type="button"
                onClick={() => setActiveScreen(screen)}
                className="group/thumbnail text-left focus:outline-none"
              >
                <div
                  className={[
                    "relative overflow-hidden rounded-[5px] border transition-all duration-300",
                    isActive
                      ? "border-[#a2754a] opacity-100"
                      : "border-black/10 opacity-50 hover:border-black/30 hover:opacity-100",
                  ].join(" ")}
                >
                  <img
                    src={asset(screen)}
                    alt={`${project.name} preview ${i + 1}`}
                    loading="lazy"
                    className="block aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-out group-hover/thumbnail:scale-[1.04]"
                  />

                  {/* Active overlay */}
                  {isActive && (
                    <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#a2754a]" />
                  )}
                </div>

                <span
                  className={[
                    "mono mt-2 block text-[8px] uppercase tracking-[.12em] transition-colors duration-300",
                    isActive ? "text-[#a2754a]" : "text-black/30",
                  ].join(" ")}
                >
                  {i === 0 ? "Cover" : `Screen / ${String(i).padStart(2, "0")}`}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Catalog({
  id = "catalog",
  number = "11",
  title = "Catalog design",
  description = (
    <>
      Good things, <em>well placed.</em>
    </>
  ),
  items = catalogIds,
  dark = false,
}: {
  id?: string;
  number?: string;
  title?: string;
  description?: ReactNode;
  items?: string[];
  dark?: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [current, setCurrent] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Track which page is most visible while scrolling
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const onScroll = () => {
      const scrollLeft = el.scrollLeft;
      const width = el.clientWidth;
      const index = Math.round(scrollLeft / (width * 0.7));
      setCurrent(Math.min(Math.max(index, 0), items.length - 1));
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [items.length]);

  // Keyboard for lightbox
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((i) =>
          i !== null ? Math.min(i + 1, items.length - 1) : i,
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((i) => (i !== null ? Math.max(i - 1, 0) : i));
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex, items.length]);

  const scrollTo = (index: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.clientWidth * 0.7;
    el.scrollTo({ left: index * cardWidth, behavior: "smooth" });
  };

  return (
    <section
      id={id}
      className={`${dark ? "ink-panel" : ""} relative overflow-hidden px-5 py-24 md:px-10 md:py-36`}
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mono flex items-center gap-3 !text-[22px] uppercase tracking-[.2em] text-black/70">
          {/* <span className="text-[#a2754a]">07</span> */}
          Catalog Design{" "}
        </div>
        <BackToFeatured dark={dark} />

        {/* Header */}
        <Reveal>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="display mt-6 max-w-[720px] text-5xl leading-[.92] tracking-[-.045em] md:text-7xl lg:text-8xl">
                {description}
              </h2>
            </div>

            <div className="flex flex-col items-start gap-3 md:items-end">
              <span
                className={`mono text-[11px] ${
                  dark ? "text-white/60" : "text-[hsl(var(--muted-foreground))]"
                }`}
              >
                {String(items.length).padStart(2, "0")} pages
              </span>
              <p
                className={`max-w-[220px] text-right text-sm leading-relaxed ${
                  dark ? "text-white/50" : "text-[hsl(var(--muted-foreground))]"
                }`}
              >
                Editorial catalog exploring product story, photography & layout
                system.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Horizontal lookbook strip */}
        <div className="relative mt-16">
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-10 snap-x snap-mandatory scrollbar-hide"
            style={{ scrollbarWidth: "none" }}
          >
            {items.map((item, i) => (
              <Reveal key={item} delay={(i % 4) + 1}>
                <button
                  onClick={() => setActiveIndex(i)}
                  className="group relative shrink-0 snap-center"
                  style={{ width: "min(380px, 78vw)" }}
                >
                  {/* Card */}
                  <div
                    className={`relative overflow-hidden rounded-sm transition-all duration-700 ${
                      dark ? "bg-[#262522]" : "bg-[#e8e5dd]"
                    } shadow-[0_15px_40px_-20px_rgba(0,0,0,0.25)] group-hover:shadow-[0_25px_50px_-15px_rgba(0,0,0,0.3)] group-hover:-translate-y-2`}
                  >
                    <img
                      src={catalogAsset(item)}
                      alt={`${title} page ${i + 1}`}
                      loading="lazy"
                      className="aspect-[3/4] w-full object-cover transition-transform duration-1000 group-hover:scale-[1.04]"
                    />

                    {/* Soft gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                    {/* Page number */}
                    <span className="absolute bottom-4 left-4 mono text-[12px] text-white/90 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    {/* Expand icon */}
                    <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#171716] opacity-0 scale-75 transition-all duration-400 group-hover:opacity-100 group-hover:scale-100">
                      <Maximize2 size={15} />
                    </span>
                  </div>

                  {/* Caption under card */}
                  <div className="mt-4 flex items-center justify-between px-1">
                    <span
                      className={`mono text-[11px] ${
                        dark ? "text-white/50" : "text-black/50"
                      }`}
                    >
                      Page {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`text-xs ${
                        dark ? "text-white/40" : "text-black/40"
                      }`}
                    >
                      Click to open
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}

            {/* Spacer so last card can center */}
            <div className="w-[10vw] shrink-0" />
          </div>

          {/* Progress bar + navigation */}
          <div className="mt-6 flex items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <button
                onClick={() => scrollTo(Math.max(current - 1, 0))}
                className={`flex h-10 w-10 items-center justify-center rounded-full border transition ${
                  dark
                    ? "border-white/20 text-white hover:bg-white/10"
                    : "border-black/15 text-black hover:bg-black/5"
                }`}
              >
                <ArrowLeft size={16} />
              </button>
              <button
                onClick={() =>
                  scrollTo(Math.min(current + 1, items.length - 1))
                }
                className={`flex h-10 w-10 items-center justify-center rounded-full border transition ${
                  dark
                    ? "border-white/20 text-white hover:bg-white/10"
                    : "border-black/15 text-black hover:bg-black/5"
                }`}
              >
                <ArrowRight size={16} />
              </button>
            </div>

            {/* Progress */}
            <div className="flex flex-1 items-center gap-4">
              <div
                className={`h-px flex-1 overflow-hidden rounded-full ${
                  dark ? "bg-white/15" : "bg-black/10"
                }`}
              >
                <div
                  className={`h-full transition-all duration-500 ${
                    dark ? "bg-white" : "bg-[#171716]"
                  }`}
                  style={{
                    width: `${((current + 1) / items.length) * 100}%`,
                  }}
                />
              </div>
              <span
                className={`mono text-[12px] tabular-nums ${
                  dark ? "text-white/60" : "text-black/50"
                }`}
              >
                {String(current + 1).padStart(2, "0")} /{" "}
                {String(items.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-14">
          <BackToFeatured dark={dark} />
        </div>
      </div>

      {/* Cinematic Lightbox */}
      {activeIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f0f0e]/95 backdrop-blur-xl">
          {/* Close */}
          <button
            onClick={() => setActiveIndex(null)}
            className="absolute right-6 top-6 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <X size={20} />
          </button>

          {/* Side arrows */}
          <button
            onClick={() =>
              setActiveIndex((i) => (i !== null ? Math.max(i - 1, 0) : i))
            }
            disabled={activeIndex === 0}
            className="absolute left-5 top-1/2 z-10 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 disabled:opacity-20 md:left-10"
          >
            <ArrowLeft size={24} />
          </button>

          <button
            onClick={() =>
              setActiveIndex((i) =>
                i !== null ? Math.min(i + 1, items.length - 1) : i,
              )
            }
            disabled={activeIndex === items.length - 1}
            className="absolute right-5 top-1/2 z-10 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 disabled:opacity-20 md:right-10"
          >
            <ArrowRight size={24} />
          </button>

          {/* Main image with soft frame */}
          <div className="relative max-h-[88vh] max-w-[90vw] overflow-hidden rounded-sm shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)]">
            <img
              src={catalogAsset(items[activeIndex])}
              alt={`Catalog page ${activeIndex + 1}`}
              className="max-h-[88vh] w-auto object-contain"
            />
          </div>

          {/* Bottom indicator */}
          <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-4">
            <span className="mono text-sm tracking-widest text-white/70">
              {String(activeIndex + 1).padStart(2, "0")} —{" "}
              {String(items.length).padStart(2, "0")}
            </span>

            <div className="flex gap-2">
              {items.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === activeIndex
                      ? "w-8 bg-white"
                      : "w-1.5 bg-white/30 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function MobileDesign() {
  return (
    <section id="mobile" className="bg-[#171716] px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1440px]">
        <div className="mono flex items-center gap-3 !text-[22px] uppercase tracking-[.2em] text-white/70">
          {/* <span className="text-[#a2754a]">07</span> */}
          Mobile app design
        </div>
        <BackToFeatured dark />

        {/* Section Header */}
        <Reveal>
          <div className="mb-20">
            <div className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <h2 className="display max-w-[760px] text-5xl leading-[.9] tracking-[-.045em] text-[#e9e7df] md:text-7xl">
                Small <em>screens.</em>
                <br />
                Clear journeys.
              </h2>

              <p className="max-w-[340px] text-sm leading-relaxed text-white/45">
                Mobile experiences designed around clarity, intuitive
                navigation, and purposeful interactions.
              </p>
            </div>
          </div>
        </Reveal>

        {/* ========================================================= */}
        {/* TRAVEL APP */}
        {/* ========================================================= */}

        <Reveal delay={1}>
          <div>
            {/* Project Number */}
            <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-4">
              <span className="mono text-[10px] uppercase tracking-[.16em] text-[#a2754a]">
                01 / Mobile App
              </span>

              <span className="mono text-[10px] uppercase tracking-[.14em] text-white/30">
                UI / UX · Travel
              </span>
            </div>

            {/* Intro + Mockups */}
            <div className="grid items-center gap-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
              {/* LEFT — Project Information */}
              <div className="max-w-[520px]">
                <h3 className="display text-5xl leading-[.9] tracking-[-.045em] text-[#e9e7df] md:text-7xl">
                  Travel
                  <br />
                  <em>app.</em>
                </h3>

                <p className="mt-8 text-base font-medium leading-[1.7] text-white/60">
                  A mobile travel experience designed to make discovering
                  destinations, planning trips, and saving memorable places feel
                  simple and engaging.
                </p>

                {/* Project Details */}
                <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-7 border-t border-white/10 pt-6">
                  <div>
                    <span className="mono text-[10px] uppercase tracking-[.14em] text-white/30">
                      Project
                    </span>
                    <p className="mt-2 text-sm text-white/75">
                      Travel Experience
                    </p>
                  </div>

                  <div>
                    <span className="mono text-[10px] uppercase tracking-[.14em] text-white/30">
                      Role
                    </span>
                    <p className="mt-2 text-sm text-white/75">UI/UX Designer</p>
                  </div>

                  <div>
                    <span className="mono text-[10px] uppercase tracking-[.14em] text-white/30">
                      Platform
                    </span>
                    <p className="mt-2 text-sm text-white/75">Mobile App</p>
                  </div>

                  <div>
                    <span className="mono text-[10px] uppercase tracking-[.14em] text-white/30">
                      Focus
                    </span>
                    <p className="mt-2 text-sm text-white/75">
                      Discovery · Planning
                    </p>
                  </div>
                </div>

                {/* Key Features */}
                <div className="mt-10">
                  <span className="mono text-[10px] uppercase tracking-[.14em] text-[#a2754a]">
                    Key features
                  </span>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-white/55">
                    <li>• Destination discovery and exploration</li>
                    <li>• Search and category-based browsing</li>
                    <li>• Trip planning and itinerary management</li>
                    <li>• Save and organize favourite places</li>
                    <li>• Clean, visual-first travel experience</li>
                  </ul>
                </div>
              </div>

              {/* RIGHT — Phone Mockups */}
              <div className="relative flex min-h-[520px] items-center justify-center overflow-hidden md:min-h-[620px]">
                {/* Back Phone */}
                <div className="absolute right-[4%] top-[4%] w-[27%] max-w-[210px] rotate-[7deg] opacity-70">
                  <div className="overflow-hidden rounded-[28px] border-[6px] border-[#292929] bg-black shadow-2xl">
                    <img
                      src={asset(mobileIds[4])}
                      alt="Travel app screen"
                      className="block w-full"
                    />
                  </div>
                </div>

                {/* Main Phone */}
                <div className="relative z-10 w-[38%] max-w-[290px] -rotate-[2deg]">
                  <div className="overflow-hidden rounded-[34px] border-[7px] border-[#292929] bg-black shadow-[0_30px_80px_rgba(0,0,0,.5)]">
                    <img
                      src={asset(mobileIds[0])}
                      alt="Travel app main screen"
                      className="block w-full"
                    />
                  </div>
                </div>

                {/* Front Phone */}
                <div className="absolute bottom-[2%] left-[7%] z-20 w-[30%] max-w-[230px] rotate-[-7deg]">
                  <div className="overflow-hidden rounded-[30px] border-[6px] border-[#292929] bg-black shadow-2xl">
                    <img
                      src={asset(mobileIds[2])}
                      alt="Travel app screen"
                      className="block w-full"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* All Travel Screens */}
            <div className="mt-24 border-t border-white/10 pt-6">
              <div className="mb-10 flex items-end justify-between">
                <div>
                  <span className="mono text-[10px] uppercase tracking-[.14em] text-[#a2754a]">
                    Interface
                  </span>

                  <h4 className="display mt-2 text-3xl tracking-[-.035em] text-[#e9e7df] md:text-4xl">
                    App screens
                  </h4>
                </div>

                <span className="mono hidden text-[10px] uppercase tracking-[.14em] text-white/25 md:block">
                  06 screens
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6 lg:gap-6">
                {mobileIds.map((item, i) => (
                  <Reveal key={item} delay={(i % 3) + 1}>
                    <div className="group transition-all duration-500 ease-out hover:-translate-y-1 hover:scale-[1.012] hover:shadow-[0_18px_40px_rgba(0,0,0,0.22)]">
                      <div className="overflow-hidden">
                        <img
                          src={asset(item)}
                          alt={`Travel app screen ${i + 1}`}
                          loading="lazy"
                          className="block w-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                        />
                      </div>

                      <span className="mono mt-3 block text-[9px] text-white/20">
                        0{i + 1}
                      </span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* ========================================================= */}
        {/* TASK MANAGEMENT APP */}
        {/* ========================================================= */}

        <Reveal delay={2}>
          <div className="mt-40">
            {/* Project Number */}
            <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-4">
              <span className="mono text-[10px] uppercase tracking-[.16em] text-[#a2754a]">
                02 / Mobile App
              </span>

              <span className="mono text-[10px] uppercase tracking-[.14em] text-white/30">
                UI / UX · Productivity
              </span>
            </div>

            {/* Intro + Mockups */}
            <div className="grid items-center gap-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
              {/* LEFT — Project Information */}
              <div className="max-w-[520px]">
                <h3 className="display text-5xl leading-[.9] tracking-[-.045em] text-[#e9e7df] md:text-7xl">
                  Task
                  <br />
                  <em>management.</em>
                </h3>

                <p className="mt-8 text-base font-medium leading-[1.7] text-white/60">
                  A focused productivity app designed to help users organize
                  tasks, manage priorities, and keep everyday work moving
                  without unnecessary friction.
                </p>

                {/* Project Details */}
                <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-7 border-t border-white/10 pt-6">
                  <div>
                    <span className="mono text-[10px] uppercase tracking-[.14em] text-white/30">
                      Project
                    </span>
                    <p className="mt-2 text-sm text-white/75">
                      Productivity App
                    </p>
                  </div>

                  <div>
                    <span className="mono text-[10px] uppercase tracking-[.14em] text-white/30">
                      Role
                    </span>
                    <p className="mt-2 text-sm text-white/75">UI/UX Designer</p>
                  </div>

                  <div>
                    <span className="mono text-[10px] uppercase tracking-[.14em] text-white/30">
                      Platform
                    </span>
                    <p className="mt-2 text-sm text-white/75">Mobile App</p>
                  </div>

                  <div>
                    <span className="mono text-[10px] uppercase tracking-[.14em] text-white/30">
                      Focus
                    </span>
                    <p className="mt-2 text-sm text-white/75">
                      Tasks · Productivity
                    </p>
                  </div>
                </div>

                {/* Key Features */}
                <div className="mt-10">
                  <span className="mono text-[10px] uppercase tracking-[.14em] text-[#a2754a]">
                    Key features
                  </span>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-white/55">
                    <li>• Quick task creation and organization</li>
                    <li>• Priority and category management</li>
                    <li>• Daily task overview and progress</li>
                    <li>• Simple navigation between work areas</li>
                    <li>• Focused interface for everyday productivity</li>
                  </ul>
                </div>
              </div>

              {/* RIGHT — Phone Mockups */}
              <div className="relative flex min-h-[520px] items-center justify-center overflow-hidden md:min-h-[620px]">
                {/* Back Phone */}
                <div className="absolute right-[4%] top-[4%] w-[27%] max-w-[210px] rotate-[7deg] opacity-70">
                  <div className="overflow-hidden rounded-[28px] border-[6px] border-[#292929] bg-black shadow-2xl">
                    <img
                      src={asset(taskManagementIds[3])}
                      alt="Task management app screen"
                      className="block w-full"
                    />
                  </div>
                </div>

                {/* Main Phone */}
                <div className="relative z-10 w-[38%] max-w-[290px] rotate-[2deg]">
                  <div className="overflow-hidden rounded-[34px] border-[7px] border-[#292929] bg-black shadow-[0_30px_80px_rgba(0,0,0,.5)]">
                    <img
                      src={asset(taskManagementIds[0])}
                      alt="Task management app main screen"
                      className="block w-full"
                    />
                  </div>
                </div>

                {/* Front Phone */}
                <div className="absolute bottom-[2%] left-[7%] z-20 w-[30%] max-w-[230px] rotate-[-7deg]">
                  <div className="overflow-hidden rounded-[30px] border-[6px] border-[#292929] bg-black shadow-2xl">
                    <img
                      src={asset(taskManagementIds[2])}
                      alt="Task management app screen"
                      className="block w-full"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* All Task Screens */}
            <div className="mt-24 border-t border-white/10 pt-6">
              <div className="mb-10 flex items-end justify-between">
                <div>
                  <span className="mono text-[10px] uppercase tracking-[.14em] text-[#a2754a]">
                    Interface
                  </span>

                  <h4 className="display mt-2 text-3xl tracking-[-.035em] text-[#e9e7df] md:text-4xl">
                    App screens
                  </h4>
                </div>

                <span className="mono hidden text-[10px] uppercase tracking-[.14em] text-white/25 md:block">
                  05 screens
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-7">
                {taskManagementIds.map((item, i) => (
                  <Reveal key={item} delay={(i % 3) + 1}>
                    <div className="group transition-all duration-500 ease-out hover:-translate-y-1 hover:scale-[1.012] hover:shadow-[0_18px_40px_rgba(0,0,0,0.22)]">
                      <div className="overflow-hidden">
                        <img
                          src={asset(item)}
                          alt={`Task management app screen ${i + 1}`}
                          loading="lazy"
                          className="block w-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                        />
                      </div>

                      <span className="mono mt-3 block text-[9px] text-white/20">
                        0{i + 1}
                      </span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-8">
          <BackToFeatured dark />
        </div>
      </div>
    </section>
  );
}

function WebsiteDesign() {
  return (
    <section
      id="websites"
      className="bg-[#d7d4cc] px-5 py-24 md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mono flex items-center gap-3 !text-[22px] uppercase tracking-[.2em] text-black/70">
          {/* <span className="text-[#a2754a]">07</span> */}
          Website design
        </div>
        <BackToFeatured />

        {/* =========================================================
            SECTION HEADING
        ========================================================= */}

        <Reveal>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="display mt-6 max-w-[760px] text-5xl leading-[.95] tracking-[-.04em] md:text-7xl">
                Digital spaces with <em>direction.</em>
              </h2>
            </div>

            <p className="max-w-[360px] text-base font-medium leading-relaxed text-black/70">
              Four digital experiences exploring fashion, food, beauty,
              skincare, and different visual directions.
            </p>
          </div>
        </Reveal>

        {/* =========================================================
            WEBSITE OVERVIEW — 2 × 2
        ========================================================= */}

        <div className="mx-auto mt-20 grid max-w-[1120px] grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 md:gap-x-12 md:gap-y-20">
          {websiteProjects.map((project, i) => (
            <Reveal key={project.id} delay={(i % 2) + 1}>
              <a href={`#website-${project.id}`} className="group block">
                {/* Cover */}
                <div className="group/cover relative overflow-hidden rounded-[18px] bg-[#ebe8e1]">
                  <img
                    src={asset(project.cover)}
                    alt={`${project.name} website`}
                    loading="lazy"
                    className="block aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover/cover:scale-[1.025]"
                  />

                  {/* Black transparent hover */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-500 ease-out group-hover/cover:bg-black/45">
                    <div className="translate-y-3 opacity-0 transition-all duration-500 ease-out group-hover/cover:translate-y-0 group-hover/cover:opacity-100">
                      <span className="mono flex items-center gap-3 text-[10px] uppercase tracking-[.18em] text-white">
                        View project
                        <ArrowUpRight
                          size={14}
                          strokeWidth={1.5}
                          className="transition-transform duration-300 group-hover/cover:translate-x-1 group-hover/cover:-translate-y-1"
                        />
                      </span>
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="mt-2 rounded-[14px] bg-[#e9e6de] px-4 py-3.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-3">
                      <span className="mono text-[9px] text-[#a2754a]">
                        {String(i + 1).padStart(2, "0")}
                      </span>

                      <h3 className="display text-xl tracking-[-.025em]">
                        {project.name}
                      </h3>
                    </div>

                    <div className="flex h-7 w-7 items-center justify-center rounded-full border border-black/10 transition-all duration-300 group-hover:border-black/25 group-hover:bg-[#d7d4cc]">
                      <ArrowUpRight
                        size={13}
                        strokeWidth={1.5}
                        className="text-black/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-black"
                      />
                    </div>
                  </div>

                  <p className="mono mt-1.5 text-[9px] uppercase tracking-[.12em] text-black/40">
                    {project.category}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        {/* =========================================================
            DETAILED WEBSITE CASE STUDIES
        ========================================================= */}

        <div className="mt-32 md:mt-48">
          {websiteProjects.map((project, projectIndex) => (
            <article
              key={project.id}
              id={`website-${project.id}`}
              className="scroll-mt-20 border-t border-black/15 py-20 md:py-32"
            >
              {/* =====================================================
                  PROJECT HEADING
              ===================================================== */}

              <Reveal>
                <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <span className="mono text-[10px] uppercase tracking-[.14em] text-[#a2754a]">
                        {String(projectIndex + 1).padStart(2, "0")}
                      </span>

                      <span className="h-px w-8 bg-black/20" />

                      <span className="mono text-[10px] uppercase tracking-[.14em] text-black/45">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="display text-5xl tracking-[-.04em] md:text-8xl">
                      {project.name}
                    </h3>
                  </div>

                  <span className="mono text-[10px] uppercase tracking-[.14em] text-black/35">
                    Website case study
                  </span>
                </div>
              </Reveal>

              {/* =====================================================
                  ABOUT + INTERACTIVE WEBSITE PREVIEW
                ===================================================== */}

              <div className="grid grid-cols-1 gap-10 lg:grid-cols-[.75fr_1.65fr] lg:items-center lg:gap-16">
                {/* LEFT — PROJECT INFORMATION */}
                <Reveal>
                  <div className="max-w-[420px]">
                    {/* About */}
                    <span className="mono text-[10px] uppercase tracking-[.14em] text-[#a2754a]">
                      About the project
                    </span>

                    <p className="mt-5 text-base font-medium leading-[1.7] text-black/75">
                      {project.description}
                    </p>

                    {/* Focus */}
                    <div className="mt-10 border-t border-black/15 pt-5">
                      <span className="mono text-[9px] uppercase tracking-[.14em] text-black/40">
                        Focus
                      </span>

                      <div className="mt-4 flex flex-wrap gap-2">
                        <span className="border border-black/10 bg-[#ebe8e1] px-3 py-2 text-[10px]">
                          UI/UX Design
                        </span>

                        <span className="border border-black/10 bg-[#ebe8e1] px-3 py-2 text-[10px]">
                          Web Design
                        </span>

                        <span className="border border-black/10 bg-[#ebe8e1] px-3 py-2 text-[10px]">
                          Visual Direction
                        </span>

                        <span className="border border-black/10 bg-[#ebe8e1] px-3 py-2 text-[10px]">
                          E-commerce
                        </span>
                      </div>
                    </div>

                    {/* Concept */}
                    <div className="mt-10">
                      <span className="mono text-[9px] uppercase tracking-[.14em] text-black/40">
                        Concept
                      </span>

                      <p className="mt-3 text-sm font-medium leading-relaxed text-black/60">
                        {project.short}
                      </p>
                    </div>
                  </div>
                </Reveal>

                {/* RIGHT — INTERACTIVE WEBSITE PREVIEW */}
                <Reveal delay={2}>
                  <WebsitePreview project={project} />
                </Reveal>
              </div>

              {/* =====================================================
                  BACK TO OVERVIEW
              ===================================================== */}

              <div className="mt-10 flex justify-end">
                <a
                  href="#websites"
                  className="mono group flex items-center gap-2 text-[9px] uppercase tracking-[.14em] text-black/40 transition-colors duration-300 hover:text-black"
                >
                  Back to websites
                  <ArrowUpRight
                    size={12}
                    className="rotate-[-45deg] transition-transform duration-300 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8">
          <BackToFeatured />
        </div>
      </div>
    </section>
  );
}

function CookissCampaign() {
  const [activePost, setActivePost] = useState(0);

  const active = cookissCampaign.posts[activePost];

  return (
    <section
      id="cookiss"
      className="overflow-hidden bg-[#ebe8e1] px-5 py-24 md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mono flex items-center gap-3 !text-[22px] uppercase tracking-[.2em] text-black/70">
          {/* <span className="text-[#a2754a]">07</span> */}
          Branding & Social Campaign{" "}
        </div>
        <BackToFeatured />

        {/* =========================================================
            HEADER
        ========================================================= */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_.7fr] lg:items-end">
          <Reveal>
            <div>
              <div className="mb-5 flex items-center gap-3"></div>

              <h2 className="display text-6xl leading-[.88] tracking-[-.05em] md:text-8xl">
                COOKISS
              </h2>

              <p className="display mt-4 text-3xl tracking-[-.035em] text-black/50 md:text-5xl">
                Made With <em>Love.</em>
              </p>
            </div>
          </Reveal>

          <Reveal delay={2}>
            <p className="max-w-[420px] text-sm font-medium leading-[1.75] text-black/60 lg:ml-auto">
              {cookissCampaign.description}
            </p>
          </Reveal>
        </div>

        {/* =========================================================
            BRANDING INTRO
        ========================================================= */}
        <Reveal>
          <div className="mt-20 border-y border-black/10 py-6">
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              <div>
                <span className="mono text-[9px] uppercase tracking-[.14em] text-black/35">
                  Project
                </span>

                <p className="mt-2 text-sm font-medium">Bakery Campaign</p>
              </div>

              <div>
                <span className="mono text-[9px] uppercase tracking-[.14em] text-black/35">
                  Role
                </span>

                <p className="mt-2 text-sm font-medium">Graphic Designer</p>
              </div>

              <div>
                <span className="mono text-[9px] uppercase tracking-[.14em] text-black/35">
                  Deliverables
                </span>

                <p className="mt-2 text-sm font-medium">Branding + Social</p>
              </div>

              <div>
                <span className="mono text-[9px] uppercase tracking-[.14em] text-black/35">
                  Direction
                </span>

                <p className="mt-2 text-sm font-medium">
                  Playful · Retro · Warm
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* =========================================================
            BRAND DIRECTION
        ========================================================= */}
        <div className="mt-24 grid grid-cols-1 gap-12 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
          {/* LEFT */}
          <Reveal>
            <div>
              <div className="flex items-center gap-3">
                <Sparkles
                  size={15}
                  strokeWidth={1.5}
                  className="text-[#a2754a]"
                />

                <span className="mono text-[10px] uppercase tracking-[.16em] text-[#a2754a]">
                  Brand Direction
                </span>
              </div>

              <h3 className="display mt-5 max-w-[420px] text-4xl leading-[.95] tracking-[-.04em] md:text-6xl">
                A bakery identity with a little more <em>personality.</em>
              </h3>

              <p className="mt-6 max-w-[420px] text-sm font-medium leading-[1.75] text-black/55">
                Instead of following a typical soft bakery aesthetic, the
                campaign uses a stronger graphic language. Bold red fields,
                creamy typography, food cut-outs, oversized type, and playful
                compositions create a visual system that feels memorable and
                instantly recognizable.
              </p>
            </div>
          </Reveal>

          {/* RIGHT — PALETTE */}
          <Reveal delay={2}>
            <div className="border-t border-black/10 pt-5">
              <div className="flex items-center gap-3">
                <Palette
                  size={15}
                  strokeWidth={1.5}
                  className="text-[#a2754a]"
                />

                <span className="mono text-[10px] uppercase tracking-[.16em] text-[#a2754a]">
                  Colour System
                </span>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
                {cookissCampaign.palette.map((color) => (
                  <div key={color.hex} className="group">
                    <div
                      className={`h-32 rounded-[12px] border border-black/10 ${color.className} transition-transform duration-500 group-hover:-translate-y-1`}
                    />

                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-xs font-medium">{color.name}</span>

                      <span className="mono text-[8px] uppercase tracking-[.08em] text-black/35">
                        {color.hex}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* =========================================================
              SOCIAL CAMPAIGN
            ========================================================= */}

        <div className="mt-32">
          <Reveal>
            <div className="border-t border-black/10 pt-6">
              <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
                <div>
                  <div className="flex items-center gap-3">
                    <Instagram
                      size={15}
                      strokeWidth={1.5}
                      className="text-[#a2754a]"
                    />

                    <span className="mono text-[10px] uppercase tracking-[.16em] text-[#a2754a]">
                      Social Campaign
                    </span>
                  </div>

                  <h3 className="display mt-3 max-w-[850px] text-4xl leading-[.95] tracking-[-.045em] md:text-6xl">
                    A feed designed to feel like a{" "}
                    <em className="font-normal">brand.</em>
                  </h3>
                </div>

                <span className="mono text-[9px] uppercase tracking-[.14em] text-black/30">
                  06 Campaign Posts
                </span>
              </div>
            </div>
          </Reveal>

          {/* Campaign introduction */}
          <Reveal delay={1}>
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-[1.2fr_.8fr] md:items-end">
              <p className="max-w-[650px] text-sm font-medium leading-[1.8] text-black/55">
                The COOKISS social campaign translates the personality of a
                playful bakery into a consistent visual system. Product moments,
                promotions, typography, photography, and graphic elements were
                designed to work together rather than feel like isolated posts.
              </p>

              <div className="md:justify-self-end">
                <div className="flex items-center gap-3">
                  <span className="mono text-[8px] uppercase tracking-[.14em] text-black/30">
                    Direction
                  </span>

                  <span className="h-px w-8 bg-black/15" />

                  <span className="mono text-[8px] uppercase tracking-[.14em] text-[#9F272B]">
                    Playful / Warm / Bold
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Main campaign composition */}
          <Reveal delay={2}>
            <div className="mt-14 overflow-hidden rounded-[22px] bg-[#CDC891] p-5 md:p-8">
              {/* HEADER */}
              <div className="mb-8 flex items-end justify-between gap-6">
                <div>
                  <span className="mono text-[8px] uppercase tracking-[.16em] text-white/50">
                    Campaign Series
                  </span>

                  <h4 className="display mt-2 text-3xl leading-[.95] tracking-[-.035em] text-white md:text-4xl">
                    Six moments. <em className="font-normal">One identity.</em>
                  </h4>
                </div>

                <span className="mono hidden text-[8px] uppercase tracking-[.14em] text-white/40 sm:block">
                  01 — 06
                </span>
              </div>

              {/* SIX POSTS */}
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5">
                {cookissCampaign.posts.map((post, index) => (
                  <div key={post.id} className="group">
                    {/* POST */}
                    <div className="relative overflow-hidden rounded-[14px] bg-[#FFF3B0]">
                      <img
                        src={cookissAsset(post.image)}
                        alt={`${cookissCampaign.name} ${post.title}`}
                        loading="lazy"
                        className="block aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                      />

                      {/* Number */}
                      <div className="absolute left-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-[#171716]/80 backdrop-blur-sm">
                        <span className="mono text-[8px] text-white">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      {/* Hover */}
                      <div className="absolute inset-0 flex items-end bg-black/0 p-4 transition-all duration-500 group-hover:bg-black/15">
                        <span className="translate-y-2 text-[9px] font-medium text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                          {post.title}
                        </span>
                      </div>
                    </div>

                    {/* META */}
                    <div className="mt-3 flex items-start justify-between gap-3 px-0.5">
                      <div>
                        <p className="text-[11px] font-medium text-white">
                          {post.title}
                        </p>

                        <span className="mono mt-1 block text-[7px] uppercase tracking-[.1em] text-white/40">
                          {post.type}
                        </span>
                      </div>

                      <span className="mono pt-0.5 text-[7px] text-white/30">
                        {post.id}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* FOOTER */}
              <div className="mt-8 flex items-center justify-between border-t border-white/15 pt-5">
                <span className="mono text-[7px] uppercase tracking-[.14em] text-white/40">
                  Product · Promotion · Storytelling
                </span>

                <span className="mono text-[7px] uppercase tracking-[.14em] text-[#FFF3B0]">
                  COOKISS
                </span>
              </div>
            </div>
          </Reveal>

          {/* Campaign takeaway */}
          <Reveal delay={1}>
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="border-t border-black/10 pt-4">
                <span className="mono text-[8px] uppercase tracking-[.13em] text-black/30">
                  Content
                </span>

                <p className="mt-2 text-sm font-medium">
                  Product · Promotion · Storytelling
                </p>
              </div>

              <div className="border-t border-black/10 pt-4">
                <span className="mono text-[8px] uppercase tracking-[.13em] text-black/30">
                  Visual Language
                </span>

                <p className="mt-2 text-sm font-medium">
                  Red · Cream · Pistachio · Bold Type
                </p>
              </div>

              <div className="border-t border-black/10 pt-4">
                <span className="mono text-[8px] uppercase tracking-[.13em] text-black/30">
                  Approach
                </span>

                <p className="mt-2 text-sm font-medium">
                  Consistent system, varied compositions
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* =========================================================
               BRAND APPLICATIONS / PACKAGING
            ========================================================= */}

        <div className="mt-32">
          <Reveal>
            <div className="border-t border-black/10 pt-6">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <span className="mono text-[10px] uppercase tracking-[.16em] text-[#a2754a]">
                    Brand Applications
                  </span>

                  <h3 className="display mt-3 max-w-[850px] text-4xl leading-[.95] tracking-[-.045em] md:text-6xl">
                    From the social feed to the{" "}
                    <em className="font-normal">bakery.</em>
                  </h3>
                </div>

                <span className="mono hidden pt-1 text-[9px] uppercase tracking-[.14em] text-black/30 md:block">
                  Packaging / Identity
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={1}>
            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_.32fr] lg:items-end">
              {/* REAL PACKAGING IMAGE */}
              <div className="group relative overflow-hidden rounded-[22px] bg-[#5C1719]">
                <div className="relative overflow-hidden">
                  <img
                    src="/assets/brading.jpeg"
                    alt="COOKISS realistic packaging and brand applications"
                    loading="lazy"
                    className="block h-auto w-full object-contain transition-transform duration-[1200ms] ease-out group-hover:scale-[1.012]"
                  />

                  {/* subtle image treatment */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-white/[0.04]" />

                  {/* small label */}
                  <div className="absolute left-5 top-5 md:left-7 md:top-7">
                    <span className="mono rounded-full border border-white/20 bg-black/10 px-3 py-2 text-[7px] uppercase tracking-[.14em] text-white/75 backdrop-blur-md">
                      COOKISS / Packaging
                    </span>
                  </div>
                </div>
              </div>

              {/* SIDE STORY */}
              <div>
                <span className="mono text-[9px] uppercase tracking-[.14em] text-[#a2754a]">
                  Real-world touchpoints
                </span>

                <h4 className="display mt-4 text-4xl leading-[.95] tracking-[-.04em] md:text-5xl">
                  The identity works beyond the <em>screen.</em>
                </h4>

                <p className="mt-6 text-sm font-medium leading-[1.8] text-black/55">
                  The same colour palette, typography, graphic language, and
                  playful personality extend into physical bakery packaging —
                  making the campaign feel like part of a complete brand rather
                  than a collection of digital assets.
                </p>

                {/* APPLICATION LIST */}
                <div className="mt-10 border-t border-black/10">
                  {[
                    ["01", "Bakery Boxes"],
                    ["02", "Takeaway Bags"],
                    ["03", "Coffee Packaging"],
                    ["04", "Product Wrapping"],
                  ].map(([number, label]) => (
                    <div
                      key={number}
                      className="flex items-center justify-between border-b border-black/10 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="mono text-[8px] text-[#a2754a]">
                          {number}
                        </span>

                        <span className="text-sm font-medium">{label}</span>
                      </div>

                      <ArrowUpRight
                        size={12}
                        strokeWidth={1.5}
                        className="text-black/25"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* BRAND APPLICATION STATEMENT */}
          <Reveal delay={2}>
            <div className="mt-12 grid grid-cols-1 gap-6 border-t border-black/10 pt-6 md:grid-cols-[.7fr_1.3fr]">
              <div>
                <span className="mono text-[9px] uppercase tracking-[.14em] text-[#a2754a]">
                  Brand System
                </span>
              </div>

              <p className="max-w-[720px] text-sm font-medium leading-[1.8] text-black/55">
                COOKISS was developed as a flexible visual identity — one that
                can shift between a social post, a promotional campaign, a
                takeaway bag, a bakery box, or a coffee cup while still being
                instantly recognizable as the same brand.
              </p>
            </div>
          </Reveal>
        </div>

        {/* =========================================================
            INSTAGRAM IN CONTEXT
        ========================================================= */}
        <div className="mt-32">
          <Reveal>
            <div className="border-t border-black/10 pt-6">
              <div className="flex items-center gap-3">
                <Instagram
                  size={15}
                  strokeWidth={1.5}
                  className="text-[#a2754a]"
                />

                <span className="mono text-[10px] uppercase tracking-[.16em] text-[#a2754a]">
                  In Context
                </span>
              </div>

              <h3 className="display mt-3 text-4xl tracking-[-.04em] md:text-6xl">
                The campaign in the feed.
              </h3>
            </div>
          </Reveal>

          <Reveal delay={2}>
            <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-[1.25fr_.75fr] lg:items-center">
              {/* =====================================================
                      TEXT
               ===================================================== */}
              <div className="max-w-[500px] lg:pl-4">
                <span className="mono text-[9px] uppercase tracking-[.15em] text-[#a2754a]">
                  Social Presence
                </span>

                <h4 className="display mt-4 text-4xl leading-[.95] tracking-[-.04em] md:text-6xl">
                  Designed to feel like a <em>real brand.</em>
                </h4>

                <p className="mt-6 text-sm font-medium leading-[1.8] text-black/55">
                  The campaign was designed as a system rather than a set of
                  unrelated posts. The same colour relationships, typography,
                  image treatment, and graphic language can move naturally
                  between Instagram, packaging, promotions, and physical bakery
                  touchpoints.
                </p>

                <div className="mt-10 grid grid-cols-2 gap-3">
                  <div className="border border-black/10 bg-white/30 p-4">
                    <span className="mono text-[8px] uppercase tracking-[.12em] text-black/35">
                      Content
                    </span>

                    <p className="mt-2 text-sm font-medium">
                      06 Campaign Posts
                    </p>
                  </div>

                  <div className="border border-black/10 bg-white/30 p-4">
                    <span className="mono text-[8px] uppercase tracking-[.12em] text-black/35">
                      System
                    </span>

                    <p className="mt-2 text-sm font-medium">
                      One Visual Language
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex items-center gap-3">
                  <span className="mono text-[8px] uppercase tracking-[.14em] text-black/30">
                    Social Media
                  </span>
                  <span className="h-px w-6 bg-black/15" />
                  <span className="mono text-[8px] uppercase tracking-[.14em] text-[#9F272B]">
                    Branding
                  </span>
                  <span className="h-px w-6 bg-black/15" />
                  <span className="mono text-[8px] uppercase tracking-[.14em] text-black/30">
                    Art Direction
                  </span>
                </div>
              </div>

              {/* =====================================================
                              THREE INSTAGRAM PHONES
                  ===================================================== */}
              <div className="relative flex min-h-[520px] items-center justify-center px-2 sm:min-h-[580px] lg:min-h-[620px]">
                {/* Phone 01 */}
                <div className="relative z-10 w-[205px] -rotate-[6deg] sm:w-[225px] lg:w-[235px]">
                  <div className="rounded-[32px] border-[7px] border-[#171716] bg-[#171716] p-1.5 shadow-[0_30px_60px_rgba(0,0,0,0.25)] transition-transform duration-700 hover:-translate-y-3">
                    <div className="overflow-hidden rounded-[24px] bg-white">
                      {/* Instagram Header */}
                      <div className="flex items-center justify-between border-b border-black/10 px-3 py-2.5">
                        <span className="text-[10px] font-bold">Instagram</span>
                        <span className="text-[7px] text-black/40">
                          COOKISS
                        </span>
                      </div>

                      {/* Profile */}
                      <div className="flex items-center gap-1.5 px-3 py-2.5">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#9F272B] text-[7px] font-bold text-[#FFF3B0]">
                          C
                        </div>

                        <div>
                          <p className="text-[7px] font-semibold">
                            cookiss.bakery
                          </p>
                          <p className="text-[6px] text-black/40">
                            Made with love
                          </p>
                        </div>
                      </div>

                      {/* Post 01 */}
                      <img
                        src={cookissAsset(cookissCampaign.posts[0].image)}
                        alt={`${cookissCampaign.name} ${cookissCampaign.posts[0].title}`}
                        className="block aspect-square w-full object-cover"
                      />

                      {/* Actions */}
                      <div className="px-3 py-2.5">
                        <div className="flex gap-2 text-[11px]">
                          <span>♡</span>
                          <span>○</span>
                          <span>↗</span>
                        </div>

                        <p className="mt-1 text-[6px] font-semibold">
                          1,248 likes
                        </p>

                        <p className="mt-1 text-[6px] text-black/60">
                          made with love ♡
                        </p>
                      </div>

                      {/* Bottom Nav */}
                      <div className="flex justify-between border-t border-black/10 px-4 py-2 text-[9px] text-black/60">
                        <span>⌂</span>
                        <span>⌕</span>
                        <span>＋</span>
                        <span>♡</span>
                        <span>○</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Phone 02 — Center */}
                <div className="relative z-20 -ml-12 w-[215px] translate-y-[-18px] sm:-ml-14 sm:w-[240px] lg:-ml-16 lg:w-[250px]">
                  <div className="rounded-[34px] border-[7px] border-[#171716] bg-[#171716] p-1.5 shadow-[0_35px_70px_rgba(0,0,0,0.28)] transition-transform duration-700 hover:-translate-y-3">
                    <div className="overflow-hidden rounded-[25px] bg-white">
                      {/* Instagram Header */}
                      <div className="flex items-center justify-between border-b border-black/10 px-3 py-2.5">
                        <span className="text-[10px] font-bold">Instagram</span>
                        <span className="text-[7px] text-black/40">
                          COOKISS
                        </span>
                      </div>

                      {/* Profile */}
                      <div className="flex items-center gap-1.5 px-3 py-2.5">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#9F272B] text-[7px] font-bold text-[#FFF3B0]">
                          C
                        </div>

                        <div>
                          <p className="text-[7px] font-semibold">
                            cookiss.bakery
                          </p>
                          <p className="text-[6px] text-black/40">
                            Made with love
                          </p>
                        </div>
                      </div>

                      {/* Post 02 */}
                      <img
                        src={cookissAsset(cookissCampaign.posts[4].image)}
                        alt={`${cookissCampaign.name} ${cookissCampaign.posts[1].title}`}
                        className="block aspect-square w-full object-cover"
                      />

                      {/* Actions */}
                      <div className="px-3 py-2.5">
                        <div className="flex gap-2 text-[11px]">
                          <span>♡</span>
                          <span>○</span>
                          <span>↗</span>
                        </div>

                        <p className="mt-1 text-[6px] font-semibold">
                          1,532 likes
                        </p>

                        <p className="mt-1 text-[6px] text-black/60">
                          fresh bread, happy mood. ♡
                        </p>
                      </div>

                      {/* Bottom Nav */}
                      <div className="flex justify-between border-t border-black/10 px-4 py-2 text-[9px] text-black/60">
                        <span>⌂</span>
                        <span>⌕</span>
                        <span>＋</span>
                        <span>♡</span>
                        <span>○</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Phone 03 */}
                <div className="relative z-10 -ml-12 w-[205px] rotate-[6deg] sm:-ml-14 sm:w-[225px] lg:-ml-16 lg:w-[235px]">
                  <div className="rounded-[32px] border-[7px] border-[#171716] bg-[#171716] p-1.5 shadow-[0_30px_60px_rgba(0,0,0,0.25)] transition-transform duration-700 hover:-translate-y-3">
                    <div className="overflow-hidden rounded-[24px] bg-white">
                      {/* Instagram Header */}
                      <div className="flex items-center justify-between border-b border-black/10 px-3 py-2.5">
                        <span className="text-[10px] font-bold">Instagram</span>
                        <span className="text-[7px] text-black/40">
                          COOKISS
                        </span>
                      </div>

                      {/* Profile */}
                      <div className="flex items-center gap-1.5 px-3 py-2.5">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#9F272B] text-[7px] font-bold text-[#FFF3B0]">
                          C
                        </div>

                        <div>
                          <p className="text-[7px] font-semibold">
                            cookiss.bakery
                          </p>
                          <p className="text-[6px] text-black/40">
                            Made with love
                          </p>
                        </div>
                      </div>

                      {/* Post 03 */}
                      <img
                        src={cookissAsset(cookissCampaign.posts[2].image)}
                        alt={`${cookissCampaign.name} ${cookissCampaign.posts[2].title}`}
                        className="block aspect-square w-full object-cover"
                      />

                      {/* Actions */}
                      <div className="px-3 py-2.5">
                        <div className="flex gap-2 text-[11px]">
                          <span>♡</span>
                          <span>○</span>
                          <span>↗</span>
                        </div>

                        <p className="mt-1 text-[6px] font-semibold">
                          1,573 likes
                        </p>

                        <p className="mt-1 text-[6px] text-black/60">
                          good vibes only ♡
                        </p>
                      </div>

                      {/* Bottom Nav */}
                      <div className="flex justify-between border-t border-black/10 px-4 py-2 text-[9px] text-black/60">
                        <span>⌂</span>
                        <span>⌕</span>
                        <span>＋</span>
                        <span>♡</span>
                        <span>○</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Small editorial annotation */}
                <div className="absolute bottom-1 left-1 hidden rotate-[-4deg] sm:block">
                  <span className="font-['Satoshi'] text-[12px] italic text-[#9F272B]">
                    Same colours
                    <br />
                    Same type
                    <br />
                    Same vibe
                  </span>
                </div>

                <div className="absolute bottom-2 left-1/2 hidden -translate-x-1/2 rotate-[3deg] sm:block">
                  <span className="font-['Satoshi'] text-[11px] italic text-[#9F272B]">
                    Different moments
                    <br />
                    Same brand ♡
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* =========================================================
            FINAL STATEMENT
        ========================================================= */}
        <Reveal>
          <div className="mt-32 border-t border-black/10 pt-10">
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <div>
                <span className="mono text-[9px] uppercase tracking-[.15em] text-[#a2754a]">
                  Outcome
                </span>

                <h3 className="display mt-4 max-w-[800px] text-4xl leading-[.95] tracking-[-.045em] md:text-7xl">
                  A playful bakery identity built to work across
                  <em> every touchpoint.</em>
                </h3>
              </div>

              <div className="flex items-center gap-2 text-black/35">
                <span className="mono text-[9px] uppercase tracking-[.12em]">
                  COOKISS
                </span>

                <ArrowUpRight size={14} strokeWidth={1.5} />
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="mx-auto mt-8 max-w-[1440px] px-5 md:px-10">
        <BackToFeatured />
      </div>
    </section>
  );
}

function ThumbnailShowcase() {
  return (
    <section
      id="thumbnails"
      className="overflow-hidden bg-[#d7d4cc] px-5 py-28 text-[#171716] md:px-10 md:py-40"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mono flex items-center gap-3 !text-[22px] uppercase tracking-[.2em] text-black/70">
          {/* <span className="text-[#a2754a]">07</span> */}
          Thumbnail design
        </div>
        <BackToFeatured />

        {/* Header */}
        <Reveal>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <h2 className="display mt-6 max-w-[760px] text-5xl leading-[.9] tracking-[-.045em] md:text-8xl">
                Designed to
                <br />
                <em className="font-normal text-black/40">earn the click.</em>
              </h2>
            </div>

            <p className="max-w-[290px] text-sm leading-[1.8] text-[hsl(var(--muted-foreground))]">
              Visual thumbnails created to capture attention quickly while
              keeping the subject, hierarchy, and story clear.
            </p>
          </div>
        </Reveal>

        {/* Thumbnail gallery */}
        <div className="relative mt-20">
          <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-2 md:gap-8">
            {/* Thumbnail 01 — Women Empowerment */}
            <Reveal delay={1}>
              <div className="group">
                <div className="mb-4 flex items-center justify-between">
                  <span className="mono text-[8px] uppercase tracking-[.2em] text-black/35">
                    Thumbnail / 01
                  </span>

                  <span className="mono text-[8px] text-black/25">01 / 02</span>
                </div>

                <div className="relative overflow-hidden bg-[#ebe8e1] p-1 md:p-2">
                  <div className="pointer-events-none absolute inset-0 z-20 border border-black/[0.08]" />

                  <img
                    src={`/assets/${thumbnailIds[0]}`}
                    alt="Women empowerment and entrepreneurs thumbnail design"
                    loading="lazy"
                    className="block aspect-video w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />

                  <div className="pointer-events-none absolute inset-0 z-10 bg-black/0 transition-all duration-500 group-hover:bg-black/[0.04]" />
                </div>

                <div className="mt-4 flex items-start justify-between border-t border-black/10 pt-3">
                  <div>
                    <h3 className="display text-2xl leading-none">
                      Women Who Build
                    </h3>

                    <p className="mono mt-2 text-[8px] uppercase tracking-[.14em] text-black/40">
                      Women empowerment · Entrepreneurship · Digital content
                    </p>
                  </div>

                  <ArrowUpRight
                    size={14}
                    strokeWidth={1}
                    className="text-black/30 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#a2754a]"
                  />
                </div>
              </div>
            </Reveal>

            {/* Thumbnail 02 — Manifestation */}
            <Reveal delay={2}>
              <div className="group">
                <div className="mb-4 flex items-center justify-between">
                  <span className="mono text-[8px] uppercase tracking-[.2em] text-black/35">
                    Thumbnail / 02
                  </span>

                  <span className="mono text-[8px] text-black/25">02 / 02</span>
                </div>

                <div className="relative overflow-hidden bg-[#ebe8e1] p-1 md:p-2">
                  <div className="pointer-events-none absolute inset-0 z-20 border border-black/[0.08]" />

                  <img
                    src={`/assets/${thumbnailIds[1]}`}
                    alt="Power of manifestation thumbnail design"
                    loading="lazy"
                    className="block aspect-video w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />

                  <div className="pointer-events-none absolute inset-0 z-10 bg-black/0 transition-all duration-500 group-hover:bg-black/[0.04]" />
                </div>

                <div className="mt-4 flex items-start justify-between border-t border-black/10 pt-3">
                  <div>
                    <h3 className="display text-2xl leading-none">
                      The Power of Manifestation
                    </h3>

                    <p className="mono mt-2 text-[8px] uppercase tracking-[.14em] text-black/40">
                      Personal growth · Mindset · Digital content
                    </p>
                  </div>

                  <ArrowUpRight
                    size={14}
                    strokeWidth={1}
                    className="text-black/30 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#a2754a]"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-8">
          <BackToFeatured />
        </div>
      </div>
    </section>
  );
}

function LogoShowcase() {
  return (
    <section
      id="logos"
      className="overflow-hidden bg-[#171716] px-5 py-28 text-[#e9e7df] md:px-10 md:py-40"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mono flex items-center gap-3 !text-[22px] uppercase tracking-[.2em] text-white/70">
          {/* <span className="text-[#a2754a]">07</span> */}
          Logo & identity
        </div>
        <BackToFeatured dark />

        <Reveal>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <h2 className="display mt-6 max-w-[800px] text-5xl leading-[.9] tracking-[-.045em] md:text-8xl">
                Logos that
                <br />
                <em className="font-normal text-black/40">
                  give ideas a face.
                </em>
              </h2>
            </div>

            <p className="max-w-[290px] text-sm leading-[1.8] text-[hsl(var(--muted-foreground))]">
              A selection of identity explorations built around typography,
              form, personality, and visual recognition.
            </p>
          </div>
        </Reveal>

        <div className="mx-auto mt-24 max-w-[1050px]">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {logoIds.map((logo, i) => (
              <Reveal key={logo} delay={(i % 3) + 1}>
                <div className="group relative aspect-square overflow-hidden bg-[#22211f]">
                  {/* Logo */}
                  <div className="absolute inset-0 flex items-center justify-center p-5 md:p-8">
                    <img
                      src={`/assets/${logo}`}
                      alt={`Logo design ${String(i + 1).padStart(2, "0")}`}
                      loading="lazy"
                      className="h-full w-full object-contain transition-all duration-700 ease-out group-hover:scale-[1.07] group-hover:opacity-80"
                    />
                  </div>

                  {/* Subtle hover background */}
                  <div className="absolute inset-0 bg-white/[0.02] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  {/* Number */}
                  <div className="absolute left-4 top-4 z-20">
                    <span className="mono text-[8px] tracking-[.18em] text-white/25 transition-colors duration-500 group-hover:text-[#a2754a]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Hover label */}
                  <div className="absolute bottom-4 left-4 z-20 translate-y-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="mono text-[8px] uppercase tracking-[.18em] text-white/50">
                      Logo / Identity
                    </span>
                  </div>

                  {/* Animated corner */}
                  <div className="absolute right-4 top-4 z-20 h-3 w-3 border-r border-t border-white/15 transition-all duration-500 group-hover:h-5 group-hover:w-5 group-hover:border-[#a2754a]" />

                  {/* Bottom line */}
                  <div className="absolute bottom-0 left-0 h-px w-0 bg-[#a2754a] transition-all duration-700 group-hover:w-full" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <BackToFeatured />
        </div>
      </div>
    </section>
  );
}

function About() {
  const tools = [
    "Adobe Photoshop",
    "Adobe Illustrator",
    "Figma",
    "CorelDRAW",
    "Canva",
    "Capcut",
    "Adobe After Effects",
    "AI-assisted tools",
  ];

  const skills = [
    "Graphic Design",
    "UI/UX Design",
    "Video Editing",
    "Web Design",
    "Content Creation",
    "Branding",
    "Packaging Design",
    "Visual Design",
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#ebe8e1] px-5 py-24 md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Label */}
        <Reveal>
          <SectionLabel>About me</SectionLabel>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-16 md:grid-cols-[.8fr_1.2fr] md:gap-20 lg:mt-20">
          {/* LEFT COLUMN */}
          <Reveal>
            <div className="max-w-[430px]">
              {/* Photo */}
              <div className="relative">
                <div className="absolute -left-3 -top-3 h-full w-full border border-[#a2754a]/50" />

                <img
                  src={asset("1-25")}
                  alt="Dixita Rana in black and white"
                  loading="lazy"
                  className="relative z-10 w-full grayscale transition-all duration-700 hover:grayscale-0"
                />

                {/* Hi Badge */}
                <div className="absolute -bottom-8 -right-4 z-20 flex items-end gap-3 bg-[#a2754a] px-5 py-5 text-[#f1eee7] md:-right-7">
                  <span className="display text-5xl leading-none">Hi.</span>
                  <span className="mono mb-1 text-[9px] uppercase tracking-[.14em]">
                    Nice to meet you
                  </span>
                </div>

                <span className="mono absolute -bottom-14 left-0 text-[9px] uppercase tracking-[.2em] text-black/40">
                  A little introduction
                  <div className="!text-[20px] text-[#a2754a] text-lg font-serif italic font-semibold tracking-tight normal-case">
                    I'm Dixitaaa.
                  </div>
                </span>
              </div>

              {/* Education */}
              <div className="mt-20 border-t border-black/20 pt-5">
                <div className="flex items-center justify-between">
                  <span className="mono text-[10px] uppercase tracking-[.2em] text-[hsl(var(--muted-foreground))]">
                    Education
                  </span>
                  <span className="mono text-[10px] text-[#a2754a]">01</span>
                </div>

                <div className="mt-5">
                  <p className="display text-2xl leading-tight tracking-[-.03em]">
                    Master in Computer Application
                  </p>
                  <p className="mt-3 text-sm font-medium text-[hsl(var(--muted-foreground))]">
                    MCA · 2025 · 9 SGPA
                  </p>
                </div>
              </div>

              {/* Experience */}
              <div className="mt-12 border-t border-black/20 pt-5">
                <div className="flex items-center justify-between">
                  <span className="mono text-[10px] uppercase tracking-[.2em] text-[hsl(var(--muted-foreground))]">
                    Experience
                  </span>
                  <span className="mono text-[10px] text-[#a2754a]">02</span>
                </div>

                <div className="mt-7 space-y-8">
                  {/* Previous Role */}
                  <div className="relative border-l border-black/20 pl-5">
                    <span className="absolute -left-[4px] top-1 h-2 w-2 rounded-full bg-black/40" />

                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-lg font-semibold tracking-tight">
                        Web Designer
                      </p>
                      <span className="mono whitespace-nowrap text-[9px] text-[hsl(var(--muted-foreground))]">
                        1 YEAR
                      </span>
                    </div>

                    <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">
                      Web Design · UI Development
                    </p>
                  </div>

                  {/* Current Role */}
                  <div className="relative border-l-2 border-[#a2754a] pl-5">
                    <span className="absolute -left-[5px] top-1 h-2 w-2 rounded-full bg-[#a2754a]" />

                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-lg font-semibold tracking-tight">
                        UI/UX & Graphic Designer
                      </p>
                      <span className="mono whitespace-nowrap text-[9px] text-[#a2754a]">
                        PRESENT
                      </span>
                    </div>

                    <p className="mt-2 text-sm leading-6 text-[hsl(var(--muted-foreground))]">
                      UI/UX · Branding · Graphic Design
                      <br />
                      Web/App Design · Social Creatives
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* Tools */}
            <div className="mt-14 border-t border-black/15 pt-5">
              <span className="mono text-[10px] uppercase tracking-[.2em] text-[hsl(var(--muted-foreground))]">
                Tools I work with
              </span>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="
                    border border-black/20 px-4 py-2.5
                    text-sm font-medium
                    transition-all duration-300
                    hover:-translate-y-1 hover:border-[#a2754a]
                    hover:bg-[#a2754a] hover:text-[#f1eee7]
                  "
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* RIGHT COLUMN */}
          <Reveal delay={1}>
            <div>
              {/* Main Heading */}
              <h4 className="display max-w-[900px] text-5xl leading-[1.02] tracking-[-.055em] md:text-6xl lg:text-[clamp(4rem,6vw,6.5rem)]">
                I’m a designer who works across{" "}
                <em className="font-normal text-[#a2754a]">
                  graphic, digital, and visual design.
                </em>
              </h4>

              {/* About Text */}
              <div className="mt-10 max-w-[650px] space-y-5">
                <p className="text-base font-medium leading-[1.7] text-[hsl(var(--muted-foreground))] md:text-lg">
                  Hi, I’m Dixita Rana. I create visual identities, digital
                  experiences, graphics, content, and other design work for
                  brands and businesses.
                </p>

                <p className="text-base font-medium leading-[1.7] text-[hsl(var(--muted-foreground))] md:text-lg">
                  I enjoy turning ideas into work that feels intentional,
                  useful, and visually strong — whether it’s a brand identity,
                  an interface, a campaign, or everyday visual communication.
                </p>
              </div>

              {/* Divider */}
              <div className="my-14 h-px w-full bg-black/15" />

              {/* What I Do */}
              <div>
                <div className="flex items-center justify-between">
                  <span className="mono text-[10px] uppercase tracking-[.2em] text-[hsl(var(--muted-foreground))]">
                    What I do
                  </span>
                  <span className="mono text-[10px] text-[#a2754a]">
                    MY EXPERTISE
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-1 border-t border-black/15 sm:grid-cols-2">
                  {skills.map((skill, index) => (
                    <div
                      key={skill}
                      className={`
                    group flex items-center gap-4 border-b border-black/15
                    py-5 transition-colors duration-300
                    hover:text-[#a2754a]
                    ${index % 2 === 0 ? "sm:border-r sm:pr-6" : "sm:pl-6"}
                  `}
                    >
                      <span className="mono text-[10px] text-[#a2754a]">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="text-base font-semibold uppercase tracking-[-.02em] md:text-lg">
                        {skill}
                      </span>

                      <span className="ml-auto translate-x-[-5px] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                        ↗
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function VideoShowcase() {
  return (
    <section
      id="videos"
      className="overflow-hidden bg-[#171716] px-5 py-28 text-[#e9e7df] md:px-10 md:py-40"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mono flex items-center gap-3 !text-[22px] uppercase tracking-[.2em] text-white/70">
          {/* <span className="text-[#a2754a]">07</span> */}
          Video editing{" "}
        </div>
        <BackToFeatured dark />

        <Reveal>
          <div className="mt-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <h2 className="display mt-6 max-w-[820px] text-5xl leading-[.9] tracking-[-.045em] md:text-8xl">
                Stories in
                <br />
                <em>motion.</em>
              </h2>
            </div>
            <p className="max-w-[300px] text-sm leading-[1.8] text-white/50">
              Short-form edits and visual stories shaped through pacing, rhythm,
              sound, typography, and purposeful transitions.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {" "}
          {videoProjects.map((video, index) => (
            <Reveal
              key={video.title}
              delay={(index % 3) + 1}
              className="w-full"
            >
              <article className="group">
                <div className="relative mx-auto aspect-[9/16] w-full max-w-[360px] overflow-hidden bg-[#292925]">
                  {video.src ? (
                    <video
                      className="h-full w-full object-cover"
                      controls
                      playsInline
                      preload="metadata"
                      poster={video.poster}
                    >
                      <source src={video.src} />
                    </video>
                  ) : (
                    <>
                      <img
                        src={video.poster}
                        alt={`${video.title} video project`}
                        loading="lazy"
                        className="h-full w-full object-cover opacity-65 transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                      />
                      <div className="absolute inset-0 bg-black/20" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/50 bg-black/25 text-white backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
                          <Play size={20} fill="currentColor" />
                        </span>
                      </div>
                      <span className="mono absolute left-5 top-5 border border-white/20 bg-black/25 px-3 py-2 text-[8px] text-white/75 backdrop-blur-sm">
                        Video coming soon
                      </span>
                    </>
                  )}
                </div>

                <div className="mt-4 flex items-start justify-between border-t border-white/12 pt-4">
                  <div>
                    <h3 className="display text-2xl leading-none text-white">
                      {video.title}
                    </h3>
                    <p className="mono mt-2 text-[8px] uppercase tracking-[.14em] text-white/40">
                      {video.category}
                    </p>
                  </div>
                  <span className="mono text-[8px] text-white/30">
                    0{index + 1}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section
      id="contact"
      className="ink-panel relative px-5 py-24 md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Label */}
        <Reveal>
          <SectionLabel number="12" light>
            <span>Open for a good brief</span>
          </SectionLabel>
        </Reveal>

        {/* Main Contact CTA */}
        <Reveal delay={1}>
          <div className="mt-16 max-w-[1100px]">
            <h2 className="display text-6xl leading-[.84] tracking-[-.05em] md:text-[9rem]">
              Have a
              <br />
              <em>point of view?</em>
            </h2>

            <div className="mt-12 max-w-[620px]">
              <p className="max-w-[520px] text-base leading-relaxed text-white/55">
                Tell me what you are building, changing, or trying to make
                people feel. A thoughtful note is a good place to begin.
              </p>

              {/* CTA Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href="#top"
                  className="inline-flex items-center gap-3 border border-white/30 px-5 py-3 text-[11px] uppercase tracking-[.12em] text-white transition-colors hover:bg-white/10"
                >
                  Back to top <ArrowUpRight size={15} />
                </a>

                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mono inline-flex items-center gap-2 text-[11px] uppercase tracking-[.12em] text-white/60 transition-colors duration-300 hover:text-white"
                >
                  View resume
                  <Download size={14} strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Contact Information */}

        <Reveal delay={2}>
          <div className="mt-24 grid gap-8 border-t border-white/15 pt-5 sm:grid-cols-2 lg:grid-cols-4">
            {/* Email */}
            <div>
              <span className="mono text-[10px] uppercase tracking-wider text-white/40">
                Email
              </span>

              <a
                href="mailto:ranadixita08@gmail.com"
                className="mt-3 flex items-center gap-2 text-sm text-white/80 transition-colors duration-300 hover:text-[#b9986e]"
              >
                <Mail size={15} strokeWidth={1.5} />
                <span className="break-all">ranadixita08@gmail.com</span>
              </a>
            </div>

            {/* Phone */}
            <div>
              <span className="mono text-[10px] uppercase tracking-wider text-white/40">
                Phone
              </span>

              <a
                href="tel:+919313133802"
                className="mt-3 flex items-center gap-2 text-sm text-white/80 transition-colors duration-300 hover:text-[#b9986e]"
              >
                <Phone size={15} strokeWidth={1.5} />
                <span>+91 93131 33802</span>
              </a>
            </div>

            {/* Availability */}
            <div>
              <span className="mono text-[10px] uppercase tracking-wider text-white/40">
                Availability
              </span>

              <p className="mt-3 text-sm text-white/80">
                Open for projects and collaborations.
              </p>
            </div>

            {/* Focus */}
            <div>
              <span className="mono text-[10px] uppercase tracking-wider text-white/40">
                Focus
              </span>

              <p className="mt-3 text-sm leading-6 text-white/80">
                UI/UX · Graphic Design · Branding
              </p>
            </div>
          </div>
        </Reveal>

        {/* Footer */}
        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-white/15 pt-5 md:flex-row">
          <span className="mono text-[11px] text-white/65">
            Dixita Rana / UI·UX + graphics
          </span>

          <span className="mono text-[11px] text-white/65">
            Made with attention · 2025
          </span>
        </div>
      </div>
    </section>
  );
}

function Home() {
  return (
    <main className="portfolio-shell grain">
      <Header />
      <Hero />
      <Marquee />
      <About />
      <FeaturedWork />
      <PosterShowcase />
      <WebsiteDesign />
      <VideoShowcase />
      <ThumbnailShowcase />
      <MobileDesign />
      <CookissCampaign />
      <LogoShowcase />
      <Catalog
        id="catalog"
        number="11"
        title="Catalog design"
        description={
          <>
            Good things, <em>well placed.</em>
          </>
        }
        items={catalogIds}
      />
      <Contact />
    </main>
  );
}

function Router() {
  return (
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <TooltipProvider>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <Router />
      </WouterRouter>
      <Toaster />
    </TooltipProvider>
  );
}

export default App;
