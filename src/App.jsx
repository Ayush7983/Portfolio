import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
} from "lucide-react";

const navLinks = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

const skills = [
  ["Languages", "C++20 / C++17, C, Python, JavaScript, SQL"],
  ["Systems", "Data structures, concurrency, memory management, OS, networking"],
  ["Tooling", "Git, CMake, Linux, Docker, perf, sanitizers"],
  ["Practice", "Unit testing, benchmarking, API design, CI/CD"],
];

const details = [
  ["Education", "B.Tech CSE, Graphic Era Hill University (2021–2025)"],
  ["Based in", "Dehradun, Uttarakhand (IST)"],
  ["Focus", "Predictable latency and explainable performance"],
];

const projects = [
  {
    number: "01",
    name: "In-Memory Key-Value Store",
    tag: "C++20",
    description:
      "A thread-safe, sharded key-value store built on a custom hash table with LRU eviction, per-key TTL expiry, and a binary protocol for realistic benchmarking.",
    details: "Sharded buckets · LRU + TTL · Custom benchmark harness",
    href: "https://github.com/Ayush7983",
  },
  {
    number: "02",
    name: "LLM Privacy Proxy",
    tag: "C++17",
    description:
      "A zero-trust intermediary that scrubs PII from prompts before they reach a cloud LLM, then unmasks the response. The provider never sees the raw data.",
    details: "RE2 rules · O(1) token vault · libcurl over HTTPS · CMake FetchContent",
    href: "https://github.com/Ayush7983/LLM-proxy",
  },
  {
    number: "03",
    name: "Blockchain in Rental Properties",
    tag: "Solidity",
    description:
      "DecentRental, a blockchain-based rental dApp where landlords list properties and tenants request rentals, with transparent agreements and ETH payments without intermediaries.",
    details: "Solidity smart contracts · React & TypeScript · Hardhat · ETH payments",
    href: "https://github.com/Ayush7983/Blockchain-in-Rental-properties",
  },
];

function Reveal({ children, className = "", delay = 0, y = 26 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ children, dark = false, className = "" }) {
  return (
    <h2
      className={`section-label ${dark ? "text-paper" : "text-ink"} ${className}`}
    >
      {children}
    </h2>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-paper/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <a href="#home" className="font-display text-lg font-extrabold tracking-[-0.06em]">
          AYUSH
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {navLinks.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-sm font-medium text-ink/60 transition-colors hover:text-ink"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 sm:flex">
          <a
            href="https://github.com/Ayush7983"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="grid size-9 place-items-center rounded-full border border-ink/15 text-ink/70 transition-colors hover:border-ink hover:text-ink"
          >
            <Github size={16} />
          </a>
          <a
            href="https://www.linkedin.com/in/ayush-bhatt-48b938234/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="grid size-9 place-items-center rounded-full border border-ink/15 text-ink/70 transition-colors hover:border-ink hover:text-ink"
          >
            <Linkedin size={16} />
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="grid size-10 place-items-center rounded-full border border-ink/15 sm:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <div
        className={`overflow-hidden border-t border-ink/10 bg-paper transition-[max-height] duration-300 sm:hidden ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col px-5 py-4">
          {navLinks.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="border-b border-ink/10 py-3 text-sm font-medium last:border-0"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  const { scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();
  const y = useTransform(scrollYProgress, [0, 0.16], [0, reduceMotion ? 0 : -35]);
  const rotate = useTransform(scrollYProgress, [0, 0.16], [0, reduceMotion ? 0 : 5]);
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <section id="home" className="bg-paper pt-[76px] text-ink">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 py-16 sm:px-8 lg:min-h-[680px] lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        <Reveal className="relative z-10">
          <p className="mb-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-ink/50">
            <span className="size-2 rounded-full bg-terracotta" />
            C++ Developer · 2025 Graduate
          </p>
          <h1 className="font-display text-[clamp(3.1rem,7vw,6.6rem)] font-extrabold leading-[0.95] tracking-[-0.035em] text-balance">
            Welcome to my portfolio.
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/60 sm:text-xl">
            I build software systems and products with a focus on performance, clarity, and
            details that hold up under pressure.
          </p>
          <a
            href="#projects"
            className="group mt-10 inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em]"
          >
            View my work
            <span className="grid size-10 place-items-center rounded-full border border-ink/20 transition-all group-hover:border-terracotta group-hover:bg-terracotta group-hover:text-paper">
              <ArrowRight size={16} />
            </span>
          </a>
        </Reveal>

        <Reveal delay={0.12} className="relative mx-auto w-full max-w-[540px]">
          <motion.div style={{ y, rotate }} className="relative aspect-square w-full">
            <div className="absolute inset-[6%] rounded-full bg-terracotta" />
            <div className="absolute inset-[12%] overflow-hidden rounded-full">
              {!portraitFailed ? (
                <img
                  src="/images/hero-portrait.png"
                  alt="Portrait of Ayush Bhatt"
                  onError={() => setPortraitFailed(true)}
                  className="size-full object-cover object-top"
                />
              ) : (
                <svg
                  viewBox="0 0 400 400"
                  role="img"
                  aria-label="Minimal portrait placeholder"
                  className="size-full"
                >
                  <rect width="400" height="400" fill="#E85D3F" />
                  <circle cx="200" cy="164" r="64" fill="#0D0D0D" />
                  <path
                    d="M92 356c8-74 52-112 108-112s100 38 108 112"
                    fill="#0D0D0D"
                  />
                  <path d="M168 164a32 32 0 0 0 64 0" stroke="#F5F4F0" strokeWidth="4" fill="none" />
                </svg>
              )}
            </div>
            <div className="absolute bottom-[6%] right-[6%] rounded-full border border-paper/40 bg-ink px-5 py-3 text-paper">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/50">
                Focus
              </span>
              <p className="text-sm font-semibold">Fast, reliable systems</p>
            </div>
          </motion.div>
        </Reveal>
      </div>

      <div className="border-t border-ink/10">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-4 text-xs uppercase tracking-[0.16em] text-ink/40 sm:px-8">
          <span>Dehradun, India</span>
          <ArrowDownRight size={14} />
          <span>Scroll to explore</span>
        </div>
      </div>
    </section>
  );
}

function About() {
  const orbitRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: orbitRef,
    offset: ["start end", "end start"],
  });
  const reduceMotion = useReducedMotion();
  const rotate = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 70]);
  const reverseRotate = useTransform(
    scrollYProgress,
    [0, 1],
    [0, reduceMotion ? 0 : -55]
  );

  return (
    <section id="about" className="bg-ink py-24 text-paper sm:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <Reveal>
          <SectionHeading dark>About me</SectionHeading>
        </Reveal>

        <div className="mt-14 grid gap-14 border-t border-paper/15 pt-10 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <p className="font-display text-2xl leading-snug tracking-[-0.03em] sm:text-3xl">
              I like software where the trade-offs are visible and the result is measurable.
            </p>
            <div className="mt-8 space-y-5 text-paper/60">
              <p>
                I graduated in 2025 with a B.Tech in Computer Science from Graphic Era Hill
                University. Most of my time went into data structures, operating systems, and
                concurrent programming — the parts of computer science where abstractions stop
                hiding the cost.
              </p>
              <p>
                C++ became my default because it keeps those costs in view. I care about memory
                layout, predictable latency, and APIs that make the right thing easy to do.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-0">
              {skills.map(([label, value]) => (
                <div
                  key={label}
                  className="grid gap-2 border-b border-paper/15 py-5 sm:grid-cols-[120px_1fr]"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-terracotta">
                    {label}
                  </span>
                  <span className="text-paper/70">{value}</span>
                </div>
              ))}
              {details.map(([label, value]) => (
                <div
                  key={label}
                  className="grid gap-2 border-b border-paper/15 py-5 sm:grid-cols-[120px_1fr]"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-terracotta">
                    {label}
                  </span>
                  <span className="text-paper/70">{value}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-20 flex justify-center">
          <div ref={orbitRef} className="relative size-[300px] sm:size-[380px]">
            <motion.div style={{ rotate }} className="absolute inset-0 rounded-full orbit-ring" />
            <motion.div
              style={{ rotate: reverseRotate }}
              className="absolute inset-[12%] rounded-full orbit-ring-dashed"
            />
            <div className="absolute inset-[28%] grid place-items-center rounded-full bg-terracotta">
              <div className="grid size-[62%] place-items-center overflow-hidden rounded-full bg-paper text-center">
                <span className="font-display text-2xl font-extrabold tracking-[-0.06em] text-ink">
                  AB
                </span>
              </div>
            </div>
            <span className="absolute left-[4%] top-[46%] size-2 rounded-full bg-terracotta" />
            <span className="absolute bottom-[14%] right-[8%] size-2 rounded-full bg-paper" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="bg-paper py-24 text-ink sm:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <Reveal>
          <SectionHeading>Projects</SectionHeading>
          <div className="mt-8 flex flex-col justify-between gap-4 border-t border-ink/15 pt-6 sm:flex-row sm:items-end">
            <p className="max-w-xl text-lg text-ink/60">
              Three projects that show how I think about data, concurrency, and trust.
            </p>
            <a
              href="https://github.com/Ayush7983"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.12em]"
            >
              All repositories <ArrowUpRight size={16} />
            </a>
          </div>
        </Reveal>

        <div className="mt-12 space-y-6">
          {projects.map((project, index) => (
            <Reveal key={project.name} delay={index * 0.08}>
              <article className="group rounded-[28px] bg-ink p-6 text-paper transition-transform duration-300 hover:-translate-y-1.5 sm:p-10">
                <div className="flex items-start justify-between gap-6">
                  <span className="font-mono text-xs tracking-[0.2em] text-paper/35">
                    {project.number}
                  </span>
                  <span className="rounded-full border border-terracotta/50 px-3 py-1 font-mono text-[11px] text-terracotta">
                    {project.tag}
                  </span>
                </div>
                <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-start">
                  <h3 className="font-display text-3xl font-bold tracking-[-0.045em] sm:text-4xl">
                    {project.name}
                  </h3>
                  <div>
                    <p className="text-paper/60">{project.description}</p>
                    <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.12em] text-paper/40">
                      {project.details}
                    </p>
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-terracotta"
                    >
                      View source <ArrowUpRight size={16} />
                    </a>
                  </div>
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
    <footer id="contact" className="bg-paper py-24 text-ink sm:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <Reveal>
          <SectionHeading>Get in touch</SectionHeading>
          <p className="mt-8 max-w-2xl text-lg text-ink/60 sm:text-xl">
            Open to software engineering roles, internships, and interesting problems that need
            someone who cares about the details.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-14">
          <div className="rounded-[28px] bg-ink p-6 text-paper sm:p-10">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-terracotta">
              Direct line
            </span>
            <a
              href="mailto:ayushbhatt9495@gmail.com"
              className="mt-5 block break-all font-display text-2xl font-bold tracking-[-0.035em] sm:text-3xl"
            >
              ayushbhatt9495@gmail.com
            </a>
            <div className="mt-8 flex gap-3">
              {[
                ["GitHub", "https://github.com/Ayush7983", Github],
                [
                  "LinkedIn",
                  "https://www.linkedin.com/in/ayush-bhatt-48b938234/",
                  Linkedin,
                ],
                ["Email", "mailto:ayushbhatt9495@gmail.com", Mail],
              ].map(([label, href, Icon]) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-full border border-paper/20 text-paper/70 transition-colors hover:border-terracotta hover:text-terracotta"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-ink/15 pt-6 text-xs uppercase tracking-[0.14em] text-ink/40 sm:flex-row">
          <span>Designed & built by Ayush Bhatt</span>
          <span>{new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    document.title = "Ayush Bhatt — C++ Developer";
  }, []);

  return (
    <div className="min-h-screen bg-paper">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
      </main>
      <Contact />
    </div>
  );
}
