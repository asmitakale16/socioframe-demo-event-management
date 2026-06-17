import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";

import heroImg from "@/assets/hero.jpg";
import jDream from "@/assets/journey-dream.jpg";
import jPlanning from "@/assets/journey-planning.jpg";
import jDesign from "@/assets/journey-design.jpg";
import jExecution from "@/assets/journey-execution.jpg";
import jCelebration from "@/assets/journey-celebration.jpg";
import jMemories from "@/assets/journey-memories.jpg";
import eWedding from "@/assets/event-wedding.jpg";
import eCorporate from "@/assets/event-corporate.jpg";
import ePrivate from "@/assets/event-private.jpg";
import eBrand from "@/assets/event-brand.jpg";
import eExclusive from "@/assets/event-exclusive.jpg";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";
import founderImg from "@/assets/founder.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Velvet Moments — Crafting Experiences Worth Remembering" },
      { name: "description", content: "Premium event design and production. Luxury weddings, galas, brand launches, and exclusive celebrations crafted with cinematic detail." },
      { property: "og:title", content: "Velvet Moments — Crafting Experiences Worth Remembering" },
      { property: "og:description", content: "Premium event design and production. Luxury weddings, galas, brand launches, and exclusive celebrations." },
      { property: "og:image", content: heroImg },
      { name: "twitter:image", content: heroImg },
    ],
  }),
  component: Index,
});

/* ------------------------------ Reveal hook ------------------------------ */
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

function Reveal({ children, className = "", as: As = "div", delay = 0 }: { children: ReactNode; className?: string; as?: any; delay?: number }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <As ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </As>
  );
}

/* ------------------------------ Loader ------------------------------ */
function Loader({ done }: { done: boolean }) {
  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-background transition-opacity duration-1000 ${done ? "pointer-events-none opacity-0" : "opacity-100"}`}
    >
      <div className="flex flex-col items-center">
        <div className="overflow-hidden">
          <div className={`font-serif text-3xl tracking-[0.4em] text-foreground transition-transform duration-1000 sm:text-5xl ${done ? "-translate-y-full" : "translate-y-0"}`}>
            VELVET
          </div>
        </div>
        <div className="mt-2 overflow-hidden">
          <div className={`font-serif text-3xl tracking-[0.4em] text-gold transition-transform duration-1000 sm:text-5xl ${done ? "translate-y-full" : "translate-y-0"}`} style={{ transitionDelay: "150ms" }}>
            MOMENTS
          </div>
        </div>
        <div className="mt-8 h-px w-32 overflow-hidden bg-border">
          <div className="h-full origin-left bg-gold" style={{ animation: "loaderBar 1.6s cubic-bezier(0.77,0,0.18,1) forwards" }} />
        </div>
        <style>{`@keyframes loaderBar { from { transform: scaleX(0); } to { transform: scaleX(1); } }`}</style>
      </div>
    </div>
  );
}

/* ------------------------------ Cursor ------------------------------ */
function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [hide, setHide] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;
    document.body.classList.add("has-cursor");
    let rx = 0, ry = 0, tx = 0, ty = 0;
    const onMove = (e: MouseEvent) => {
      setHide(false);
      tx = e.clientX; ty = e.clientY;
      if (dot.current) dot.current.style.transform = `translate(${tx - 3}px, ${ty - 3}px)`;
      const t = e.target as HTMLElement;
      const cursorLabel = t.closest<HTMLElement>("[data-cursor]")?.dataset.cursor;
      setLabel(cursorLabel ?? null);
    };
    const onLeave = () => setHide(true);
    let raf = 0;
    const tick = () => {
      rx += (tx - rx) * 0.18;
      ry += (ty - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate(${rx - 20}px, ${ry - 20}px)`;
      raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      document.body.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <div ref={dot} className={`pointer-events-none fixed left-0 top-0 z-[90] h-1.5 w-1.5 rounded-full bg-gold transition-opacity duration-300 ${hide ? "opacity-0" : "opacity-100"}`} />
      <div
        ref={ring}
        className={`pointer-events-none fixed left-0 top-0 z-[90] flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 transition-[width,height,opacity] duration-300 ${hide ? "opacity-0" : "opacity-100"} ${label ? "h-20 w-20 bg-gold/10 backdrop-blur-sm" : ""}`}
      >
        {label && <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold">{label}</span>}
      </div>
    </>
  );
}

/* ------------------------------ Nav ------------------------------ */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);
  const links = [
    ["Journey", "#journey"],
    ["Events", "#events"],
    ["Gallery", "#gallery"],
    ["Stories", "#stories"],
    ["Contact", "#contact"],
  ];
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "bg-background/70 py-4 backdrop-blur-xl" : "py-7"}`}
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 sm:px-10">
        <a href="#top" className="font-serif text-xl tracking-[0.3em] text-foreground sm:text-2xl">
          VELVET<span className="text-gold">.</span>MOMENTS
        </a>
        <nav className="hidden items-center gap-10 md:flex">
          {links.map(([l, h]) => (
            <a key={l} href={h} data-cursor="explore" className="group relative text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground transition-colors hover:text-foreground">
              {l}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full" />
            </a>
          ))}
        </nav>
        <a href="#contact" data-cursor="connect" className="hidden border border-gold/40 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.25em] text-gold transition-all duration-500 hover:bg-gold hover:text-background md:inline-block">
          Plan Your Event
        </a>
      </div>
    </header>
  );
}

/* ------------------------------ Hero ------------------------------ */
function Hero() {
  return (
    <section id="top" className="relative h-[100svh] w-full overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImg} alt="Luxury candlelit ballroom with chandeliers" className="ken-burns h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background" />
        <div className="absolute inset-0 vignette" />
      </div>

      <div className="relative z-10 flex h-full flex-col">
        <div className="flex-1" />
        <div className="mx-auto w-full max-w-[1600px] px-6 pb-24 sm:px-10 sm:pb-32">
          <div className="overflow-hidden">
            <p className="reveal in flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-gold">
              <span className="h-px w-10 bg-gold" />
              A Luxury Event Studio
            </p>
          </div>
          <h1 className="mt-8 max-w-5xl font-serif text-[14vw] leading-[0.95] tracking-tight text-foreground sm:text-[9vw] lg:text-[8.5rem]">
            <span className="block overflow-hidden">
              <span className="reveal in block" style={{ transitionDelay: "200ms" }}>Every Event</span>
            </span>
            <span className="block overflow-hidden">
              <span className="reveal in block italic text-foreground/95" style={{ transitionDelay: "400ms" }}>
                Tells <span className="gold-gradient">A Story</span>.
              </span>
            </span>
          </h1>
          <div className="mt-10 flex flex-col items-start gap-10 sm:flex-row sm:items-end sm:justify-between">
            <Reveal delay={700} className="max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
              Creating extraordinary experiences through thoughtful planning,
              beautiful design, and flawless execution.
            </Reveal>
            <Reveal delay={900} className="flex flex-wrap gap-4">
              <a href="#events" data-cursor="explore" className="group relative overflow-hidden border border-gold bg-gold px-8 py-4 text-xs font-medium uppercase tracking-[0.3em] text-background transition-all duration-500 hover:bg-transparent hover:text-gold">
                Explore Events
              </a>
              <a href="#contact" data-cursor="connect" className="border border-foreground/30 px-8 py-4 text-xs font-medium uppercase tracking-[0.3em] text-foreground transition-all duration-500 hover:border-gold hover:text-gold">
                Plan Your Event
              </a>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
        Scroll
        <span className="block h-12 w-px animate-pulse bg-gold" />
      </div>
    </section>
  );
}

/* ------------------------------ Brand Statement ------------------------------ */
function Statement() {
  return (
    <section className="relative py-40 sm:py-56">
      <div className="mx-auto max-w-6xl px-6 text-center sm:px-10">
        <Reveal className="text-[11px] uppercase tracking-[0.4em] text-gold">— Our Philosophy</Reveal>
        <Reveal delay={200}>
          <p className="mt-10 font-serif text-4xl leading-[1.15] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            We don't simply <span className="italic text-muted-foreground">organize</span> events.
            <br />
            We create <span className="gold-gradient">unforgettable memories</span>.
          </p>
        </Reveal>
        <Reveal delay={500}>
          <div className="hairline mx-auto mt-16 w-48" />
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------ Journey ------------------------------ */
const STAGES = [
  { no: "01", title: "Dream", img: jDream, copy: "Every great event begins as a whisper. A vision. A feeling. We listen carefully, then dream beyond what you imagined possible." },
  { no: "02", title: "Planning", img: jPlanning, copy: "From timelines to seating charts, every detail is mapped with surgical precision so the unexpected becomes impossible." },
  { no: "03", title: "Design", img: jDesign, copy: "Florals, light, texture, scent. We compose atmospheres that move guests through a deliberate emotional arc." },
  { no: "04", title: "Execution", img: jExecution, copy: "On the day, our team disappears into the wings. The night unfolds like a perfectly rehearsed performance." },
  { no: "05", title: "Celebration", img: jCelebration, copy: "Champagne. Laughter. The exact moment when strangers become family and a date becomes a memory." },
  { no: "06", title: "Memories", img: jMemories, copy: "What remains is the feeling — captured in film, etched in conversation, returned to for years to come." },
];

function Journey() {
  return (
    <section id="journey" className="relative bg-surface py-32 sm:py-48">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <div className="mb-24 flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <Reveal className="text-[11px] uppercase tracking-[0.4em] text-gold">— The Velvet Journey</Reveal>
            <Reveal delay={150}>
              <h2 className="mt-6 font-serif text-5xl leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
                Six chapters.
                <br />
                <span className="italic gold-gradient">One unforgettable night.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={300} className="max-w-md text-muted-foreground">
            From the first conversation to the last farewell — every event we craft moves through the same six chapters, each obsessed over with quiet luxury.
          </Reveal>
        </div>

        <div className="relative">
          <div className="absolute left-4 top-0 hidden h-full w-px bg-border md:left-1/2 md:block" />
          {STAGES.map((s, i) => {
            const left = i % 2 === 0;
            return (
              <div key={s.no} className="relative grid grid-cols-1 gap-10 py-12 md:grid-cols-2 md:gap-20 md:py-20">
                <div className={`${left ? "md:order-1" : "md:order-2"} relative`}>
                  <Reveal>
                    <div className="group relative overflow-hidden">
                      <img src={s.img} alt={s.title} loading="lazy" width={1280} height={1600} className="aspect-[4/5] w-full object-cover transition-transform duration-[1500ms] group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
                    </div>
                  </Reveal>
                </div>
                <div className={`${left ? "md:order-2" : "md:order-1"} flex items-center`}>
                  <Reveal delay={150} className="w-full">
                    <div className="text-7xl font-serif text-gold/40 sm:text-8xl">{s.no}</div>
                    <h3 className="mt-2 font-serif text-5xl tracking-tight sm:text-6xl">{s.title}</h3>
                    <div className="mt-6 h-px w-16 bg-gold" />
                    <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">{s.copy}</p>
                  </Reveal>
                </div>
                <div className="absolute left-4 top-12 hidden h-3 w-3 -translate-x-1/2 rounded-full border border-gold bg-background md:left-1/2 md:block" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Signature Events ------------------------------ */
const EVENTS = [
  { title: "Luxury Weddings", img: eWedding, no: "I", copy: "Cinematic ceremonies and receptions designed around the love story at their heart." },
  { title: "Corporate Events", img: eCorporate, no: "II", copy: "Galas, summits, and award nights produced with the discipline of a feature film." },
  { title: "Private Celebrations", img: ePrivate, no: "III", copy: "Birthdays, anniversaries, and milestones styled for the people who matter most." },
  { title: "Brand Launches", img: eBrand, no: "IV", copy: "Product debuts choreographed to move audiences from curious to converted." },
  { title: "Exclusive Gatherings", img: eExclusive, no: "V", copy: "Intimate dinners and members-only experiences for the world's most considered guest lists." },
];

function Events() {
  return (
    <section id="events" className="py-32 sm:py-48">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <div className="mb-20 max-w-3xl">
          <Reveal className="text-[11px] uppercase tracking-[0.4em] text-gold">— Signature Events</Reveal>
          <Reveal delay={150}>
            <h2 className="mt-6 font-serif text-5xl leading-[1.05] tracking-tight sm:text-7xl">
              A portfolio of <span className="italic">moments</span>.
            </h2>
          </Reveal>
        </div>

        <div className="space-y-px">
          {EVENTS.map((e, i) => (
            <Reveal key={e.title}>
              <a href="#contact" data-cursor="explore" className="group block border-t border-border last:border-b">
                <div className="grid grid-cols-12 items-center gap-6 py-10 transition-colors duration-700 group-hover:bg-surface/60">
                  <div className="col-span-2 font-serif text-2xl text-gold/60 sm:text-3xl">{e.no}</div>
                  <div className="col-span-10 sm:col-span-4">
                    <h3 className="font-serif text-3xl tracking-tight transition-colors duration-500 group-hover:text-gold sm:text-5xl">{e.title}</h3>
                  </div>
                  <div className="col-span-12 max-w-md text-muted-foreground sm:col-span-4 sm:col-start-7">
                    {e.copy}
                  </div>
                  <div className="col-span-12 sm:col-span-2">
                    <div className="overflow-hidden">
                      <img src={e.img} alt={e.title} loading="lazy" width={1280} height={1600} className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
                    </div>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Gallery ------------------------------ */
const GALLERY = [
  { img: g1, label: "Venue Design", h: "tall" },
  { img: g2, label: "Floral Arrangements", h: "short" },
  { img: g3, label: "Lighting", h: "tall" },
  { img: g4, label: "Stage Design", h: "short" },
  { img: g5, label: "Guest Experiences", h: "short" },
  { img: g6, label: "Tablescapes", h: "tall" },
];

function Gallery() {
  return (
    <section id="gallery" className="bg-surface py-32 sm:py-48">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <div className="mb-20 flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <Reveal className="text-[11px] uppercase tracking-[0.4em] text-gold">— Immersive Gallery</Reveal>
            <Reveal delay={150}>
              <h2 className="mt-6 font-serif text-5xl leading-[1.05] tracking-tight sm:text-7xl">
                Stillness from the <span className="italic gold-gradient">spectacle</span>.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={300} className="max-w-md text-muted-foreground">A selection of moments captured between the first toast and the last dance.</Reveal>
        </div>

        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
          {GALLERY.map((g, i) => (
            <Reveal key={i} delay={(i % 3) * 100} className="mb-6 break-inside-avoid">
              <a href="#contact" data-cursor="view" className="group block relative overflow-hidden">
                <img src={g.img} alt={g.label} loading="lazy" className={`w-full object-cover transition-transform duration-[1500ms] group-hover:scale-105 ${g.h === "tall" ? "aspect-[3/4]" : "aspect-square"}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                <div className="absolute bottom-6 left-6 translate-y-4 text-[11px] uppercase tracking-[0.3em] text-gold opacity-0 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100">{g.label}</div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Why ------------------------------ */
const WHY = [
  { t: "Creative Event Design", c: "We approach each celebration as a singular work — never a template, never a repeat." },
  { t: "Premium Vendor Network", c: "A trusted circle of florists, chefs, musicians, and artisans, curated over a decade." },
  { t: "End-to-End Management", c: "From the first sketch to the final teardown, one team holds the entire experience." },
  { t: "Attention To Detail", c: "The folded napkin. The candle that catches the light. The detail no one sees, but everyone feels." },
];

function Why() {
  return (
    <section className="py-32 sm:py-48">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <div className="mb-20 max-w-3xl">
          <Reveal className="text-[11px] uppercase tracking-[0.4em] text-gold">— Why Clients Choose Us</Reveal>
          <Reveal delay={150}>
            <h2 className="mt-6 font-serif text-5xl leading-[1.05] tracking-tight sm:text-7xl">
              Built on <span className="italic">discretion</span>,
              <br />
              measured in <span className="gold-gradient">detail</span>.
            </h2>
          </Reveal>
        </div>
        <div className="grid grid-cols-1 gap-px bg-border sm:grid-cols-2">
          {WHY.map((w, i) => (
            <Reveal key={w.t} delay={i * 100} className="bg-background p-10 transition-colors duration-700 hover:bg-surface sm:p-16">
              <div className="font-serif text-3xl text-gold/40">0{i + 1}</div>
              <h3 className="mt-8 font-serif text-3xl tracking-tight sm:text-4xl">{w.t}</h3>
              <p className="mt-6 max-w-md text-muted-foreground">{w.c}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Stories / Testimonials ------------------------------ */
const STORIES = [
  { name: "Customer 1", role: "Wedding · Lakeside Estate", quote: "They turned our wedding into a film we get to live inside whenever we close our eyes. Every guest is still talking about the lighting as the sun went down." },
  { name: "Customer 2", role: "Corporate Gala · Financial Sector", quote: "Six hundred guests, three keynotes, one orchestra. Velvet Moments made the impossible feel inevitable. We have already booked them for next year." },
  { name: "Customer 3", role: "Milestone Birthday", quote: "I asked for intimate and unforgettable. They delivered a night that felt curated for each of the forty people in the room." },
  { name: "Customer 4", role: "Brand Launch · Fashion House", quote: "The press wrote about the experience before the product. That is the kind of work this team does." },
  { name: "Customer 5", role: "Private Anniversary", quote: "Twenty-five years of marriage, and somehow they made the evening feel like the beginning again." },
];

function Stories() {
  return (
    <section id="stories" className="bg-surface py-32 sm:py-48">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <div className="mb-20 max-w-3xl">
          <Reveal className="text-[11px] uppercase tracking-[0.4em] text-gold">— Client Stories</Reveal>
          <Reveal delay={150}>
            <h2 className="mt-6 font-serif text-5xl leading-[1.05] tracking-tight sm:text-7xl">
              Told in <span className="italic gold-gradient">their words</span>.
            </h2>
          </Reveal>
        </div>

        <div className="space-y-px">
          {STORIES.map((s, i) => (
            <Reveal key={s.name} className="border-t border-border last:border-b">
              <div className="grid grid-cols-1 gap-8 py-16 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-3">
                  <div className="font-serif text-2xl text-gold/50">0{i + 1}</div>
                  <div className="mt-4 font-serif text-2xl">{s.name}</div>
                  <div className="mt-2 text-xs uppercase tracking-[0.25em] text-muted-foreground">{s.role}</div>
                </div>
                <blockquote className="font-serif text-2xl italic leading-[1.4] text-foreground lg:col-span-9 lg:text-4xl">
                  <span className="mr-2 text-gold">"</span>{s.quote}<span className="ml-1 text-gold">"</span>
                </blockquote>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Impact / Stats ------------------------------ */
const STATS = [
  { n: "500+", l: "Events Delivered" },
  { n: "50,000+", l: "Guests Hosted" },
  { n: "98%", l: "Client Satisfaction" },
  { n: "10+", l: "Years Experience" },
];

function CountUp({ target }: { target: string }) {
  const [val, setVal] = useState("0");
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const m = target.match(/^([\d,]+)(.*)$/);
    if (!m) { setVal(target); return; }
    const n = parseInt(m[1].replace(/,/g, ""), 10);
    const suffix = m[2];
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const start = performance.now();
          const dur = 2000;
          const tick = (t: number) => {
            const p = Math.min(1, (t - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            const cur = Math.floor(n * eased);
            setVal(cur.toLocaleString() + suffix);
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          io.disconnect();
        }
      });
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [target]);
  return <span ref={ref}>{val}</span>;
}

function Impact() {
  return (
    <section className="py-32 sm:py-48">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <Reveal className="mb-20 text-center text-[11px] uppercase tracking-[0.4em] text-gold">— Event Impact</Reveal>
        <div className="grid grid-cols-2 gap-px bg-border lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.l} delay={i * 100} className="bg-background p-10 text-center sm:p-16">
              <div className="font-serif text-5xl tracking-tight text-foreground sm:text-7xl lg:text-8xl">
                <CountUp target={s.n} />
              </div>
              <div className="mt-6 text-[11px] uppercase tracking-[0.3em] text-muted-foreground">{s.l}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Founder ------------------------------ */
function Founder() {
  return (
    <section className="bg-surface py-32 sm:py-48">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-16 px-6 sm:px-10 lg:grid-cols-12 lg:gap-24">
        <Reveal className="lg:col-span-5">
          <div className="relative overflow-hidden">
            <img src={founderImg} alt="Portrait of the founder" loading="lazy" className="aspect-[3/4] w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-surface/80 to-transparent" />
          </div>
        </Reveal>
        <div className="flex items-center lg:col-span-7">
          <div>
            <Reveal className="text-[11px] uppercase tracking-[0.4em] text-gold">— Founder</Reveal>
            <Reveal delay={150}>
              <div className="mt-6 font-serif text-2xl italic text-muted-foreground">User</div>
            </Reveal>
            <Reveal delay={300}>
              <h2 className="mt-4 font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                Designing experiences that <span className="italic gold-gradient">last a lifetime</span>.
              </h2>
            </Reveal>
            <Reveal delay={500}>
              <div className="mt-10 space-y-6 text-lg leading-relaxed text-muted-foreground">
                <p>I founded Velvet Moments after a decade of designing celebrations for clients who refused to compromise. The studio was built on a single idea — that the most luxurious thing you can give a guest is the feeling of being entirely cared for.</p>
                <p>Every event we accept is treated as a story we are honored to help tell. Nothing more, nothing less.</p>
              </div>
            </Reveal>
            <Reveal delay={700}>
              <div className="mt-10 h-px w-24 bg-gold" />
              <div className="mt-4 font-serif text-xl italic text-foreground">— User, Founder & Creative Director</div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Contact ------------------------------ */
function Contact() {
  return (
    <section id="contact" className="py-32 sm:py-48">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-24">
          <div className="lg:col-span-5">
            <Reveal className="text-[11px] uppercase tracking-[0.4em] text-gold">— Start Your Event</Reveal>
            <Reveal delay={150}>
              <h2 className="mt-6 font-serif text-5xl leading-[1.05] tracking-tight sm:text-7xl">
                Let's create something <span className="italic gold-gradient">extraordinary</span>.
              </h2>
            </Reveal>
            <Reveal delay={300}>
              <p className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground">
                From intimate celebrations to grand experiences, we're ready to bring your vision to life. Share a few details and we'll be in touch within 48 hours.
              </p>
            </Reveal>
            <Reveal delay={500} className="mt-12 space-y-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-4">
                <span className="h-px w-6 bg-gold" />
                <span>studio@velvetmoments.example</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="h-px w-6 bg-gold" />
                <span>+1 (555) 010 — 1925</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="h-px w-6 bg-gold" />
                <span>By appointment only</span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200} className="lg:col-span-7">
            <form
              onSubmit={(e) => { e.preventDefault(); }}
              className="space-y-2"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <input className="luxe-input" placeholder="Name" required />
                <input className="luxe-input" placeholder="Email" type="email" required />
                <input className="luxe-input" placeholder="Phone" type="tel" />
                <input className="luxe-input" placeholder="Event Type" />
                <input className="luxe-input sm:col-span-2" placeholder="Guest Count" type="number" />
                <textarea className="luxe-input sm:col-span-2 min-h-[120px] resize-none" placeholder="Tell us about your vision" />
              </div>
              <div className="flex flex-wrap gap-4 pt-10">
                <button type="submit" data-cursor="connect" className="border border-gold bg-gold px-10 py-4 text-xs font-medium uppercase tracking-[0.3em] text-background transition-all duration-500 hover:bg-transparent hover:text-gold">
                  Schedule Consultation
                </button>
                <button type="button" data-cursor="connect" className="border border-foreground/30 px-10 py-4 text-xs font-medium uppercase tracking-[0.3em] text-foreground transition-all duration-500 hover:border-gold hover:text-gold">
                  Start Planning
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Footer ------------------------------ */
function Footer() {
  return (
    <footer className="border-t border-border bg-surface pt-24 pb-10">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <div className="grid grid-cols-2 gap-12 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-2">
            <div className="font-serif text-2xl tracking-[0.3em]">VELVET<span className="text-gold">.</span>MOMENTS</div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">Crafting experiences worth remembering. A premium event design studio working with discerning clients worldwide.</p>
            <form onSubmit={(e) => e.preventDefault()} className="mt-8 flex max-w-sm border-b border-border focus-within:border-gold">
              <input placeholder="Your email" className="luxe-input border-0 py-3" />
              <button data-cursor="connect" className="text-xs uppercase tracking-[0.3em] text-gold hover:text-foreground">Subscribe →</button>
            </form>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-[0.3em] text-gold">Navigate</div>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              <li><a href="#journey" className="hover:text-foreground">Journey</a></li>
              <li><a href="#events" className="hover:text-foreground">Events</a></li>
              <li><a href="#gallery" className="hover:text-foreground">Gallery</a></li>
              <li><a href="#stories" className="hover:text-foreground">Stories</a></li>
            </ul>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-[0.3em] text-gold">Services</div>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              <li>Luxury Weddings</li>
              <li>Corporate Events</li>
              <li>Private Celebrations</li>
              <li>Brand Launches</li>
            </ul>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-[0.3em] text-gold">Connect</div>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground">Instagram</a></li>
              <li><a href="#" className="hover:text-foreground">Pinterest</a></li>
              <li><a href="#" className="hover:text-foreground">Vimeo</a></li>
              <li><a href="#" className="hover:text-foreground">LinkedIn</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <div>© {new Date().getFullYear()} Velvet Moments. All rights reserved.</div>
          <div className="tracking-[0.2em]">Designed by SocioFrame &amp; Co</div>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------ Page ------------------------------ */
function Index() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="relative bg-background text-foreground">
      <Loader done={loaded} />
      <Cursor />
      <Nav />
      <Hero />
      <Statement />
      <Journey />
      <Events />
      <Gallery />
      <Why />
      <Stories />
      <Impact />
      <Founder />
      <Contact />
      <Footer />
    </main>
  );
}
