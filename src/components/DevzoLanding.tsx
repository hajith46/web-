import { motion } from "framer-motion";
import {
  Globe, Briefcase, FileText, Layout, Rocket, Wrench,
  Phone, MessageSquare, PenTool, Send, CheckCircle2,
  Zap, DollarSign, Smartphone, Sparkles, HeadphonesIcon,
  ArrowRight, Github, Linkedin, Mail
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { HeroScene } from "./HeroScene";

const WHATSAPP = "https://wa.me/919150688029";

function useParallax() {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      setCoords({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);
  return coords;
}

function Section({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`relative w-full px-5 sm:px-8 lg:px-16 py-20 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-primary">
      <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-glow" />
      {children}
    </div>
  );
}

function Loader({ done }: { done: boolean }) {
  return (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#050816] transition-opacity duration-700 ${done ? "pointer-events-none opacity-0" : "opacity-100"}`}>
      <div className="flex flex-col items-center gap-6">
        <div className="relative h-20 w-20">
          <div className="absolute inset-0 rounded-full border-2 border-primary/20" />
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary border-r-primary animate-spin" />
          <div className="absolute inset-2 rounded-full border-2 border-transparent border-b-secondary border-l-secondary animate-spin" style={{ animationDirection: "reverse", animationDuration: "1.5s" }} />
        </div>
        <div className="font-display text-2xl font-bold tracking-[0.4em] text-gradient">DEVZO</div>
      </div>
    </div>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const links = [
    { href: "#services", label: "Services" },
    { href: "#process", label: "Process" },
    { href: "#portfolio", label: "Work" },
    { href: "#why", label: "Why Us" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-5"}`}>
      <div className={`mx-auto max-w-7xl px-5 sm:px-8 lg:px-16`}>
        <div className={`flex items-center justify-between rounded-2xl px-5 py-3 transition-all duration-500 ${scrolled ? "glass-strong" : ""}`}>
          <a href="#top" className="flex items-center gap-2">
            <div className="relative h-8 w-8 rounded-lg bg-primary-gradient glow-cyan">
              <div className="absolute inset-[2px] rounded-md bg-[#050816] flex items-center justify-center font-display font-bold text-primary text-sm">D</div>
            </div>
            <span className="font-display text-lg font-bold tracking-widest">DEVZO</span>
          </a>
          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">{l.label}</a>
            ))}
          </nav>
          <a href={WHATSAPP} target="_blank" rel="noopener" className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-primary-gradient px-4 py-2 text-sm font-semibold text-primary-foreground glow-cyan hover:scale-105 transition-transform">
            Hire Us <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const { x, y } = useParallax();
  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden bg-hero pt-28 pb-10">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-primary/20 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-[400px] w-[600px] rounded-full bg-secondary/30 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-16 grid lg:grid-cols-2 gap-10 items-center min-h-[80svh]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative z-10"
          style={{ transform: `translate3d(${x * -8}px, ${y * -6}px, 0)` }}
        >
          <SectionLabel>Premium Digital Agency</SectionLabel>
          <h1 className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05]">
            <span className="block text-gradient text-7xl sm:text-8xl lg:text-9xl tracking-tighter">DEVZO</span>
            <span className="mt-3 block text-3xl sm:text-4xl lg:text-5xl text-foreground">
              Build Your Professional<br />
              <span className="text-gradient">Online Presence</span>
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed">
            We create stunning websites, professional portfolios, and ATS-friendly resumes that help students, freelancers, and businesses stand out online.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#contact" className="group inline-flex items-center gap-2 rounded-xl bg-primary-gradient px-7 py-3.5 font-semibold text-primary-foreground glow-cyan hover:scale-[1.03] transition-all">
              Get Started
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#portfolio" className="inline-flex items-center gap-2 rounded-xl glass-strong px-7 py-3.5 font-semibold text-foreground hover:border-primary transition-all">
              View Portfolio
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-8">
            {[
              { n: "50+", l: "Projects" },
              { n: "100%", l: "Satisfaction" },
              { n: "24/7", l: "Support" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-3xl font-bold text-gradient">{s.n}</div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="relative h-[420px] sm:h-[520px] lg:h-[620px]" style={{ transform: `translate3d(${x * 12}px, ${y * 10}px, 0)`, transition: "transform 0.2s ease-out" }}>
          <HeroScene />
        </div>
      </div>
    </section>
  );
}

const services = [
  { icon: Globe, title: "Website Development", desc: "Custom-built, lightning-fast websites engineered with modern stacks for scale and SEO." },
  { icon: Briefcase, title: "Portfolio Websites", desc: "Showcase your work with immersive, conversion-focused portfolio experiences." },
  { icon: FileText, title: "Professional Resume Design", desc: "ATS-friendly, recruiter-approved resumes that get you the interview." },
  { icon: Layout, title: "Resume Websites", desc: "Your personal brand as a polished, link-ready single-page web resume." },
  { icon: Rocket, title: "Landing Pages", desc: "High-converting landing pages crafted for campaigns, launches, and growth." },
  { icon: Wrench, title: "Website Maintenance", desc: "Ongoing updates, security, backups, and performance tuning — handled." },
];

function ServiceCard({ s, i }: { s: typeof services[number]; i: number }) {
  const Icon = s.icon;
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: i * 0.08 }}
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        setTilt({ rx: -py * 10, ry: px * 12 });
      }}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{ transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`, transition: "transform 0.25s ease-out" }}
      className="group relative rounded-2xl glass p-7 hover:border-primary/50 transition-colors"
    >
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" style={{ background: "radial-gradient(400px circle at var(--mx,50%) var(--my,50%), oklch(0.82 0.18 220 / 0.15), transparent 40%)" }} />
      <div className="relative">
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary-gradient glow-cyan">
          <Icon className="h-7 w-7 text-primary-foreground" />
        </div>
        <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
        <div className="mt-5 inline-flex items-center gap-1.5 text-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity">
          Learn more <ArrowRight className="h-3.5 w-3.5" />
        </div>
      </div>
    </motion.div>
  );
}

function Services() {
  return (
    <Section id="services">
      <div className="text-center max-w-2xl mx-auto">
        <SectionLabel>What We Build</SectionLabel>
        <h2 className="mt-5 font-display text-4xl sm:text-5xl font-bold">
          Services engineered for <span className="text-gradient">growth</span>
        </h2>
        <p className="mt-4 text-muted-foreground">From pixel to production — full-stack digital craft for ambitious creators and brands.</p>
      </div>
      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => <ServiceCard key={s.title} s={s} i={i} />)}
      </div>
    </Section>
  );
}

const steps = [
  { icon: Phone, title: "Contact Us", desc: "Reach out via WhatsApp or the form — we respond fast." },
  { icon: MessageSquare, title: "Share Requirements", desc: "Tell us your vision, goals, content and timeline." },
  { icon: PenTool, title: "Design & Development", desc: "We design, build, and iterate with you in real time." },
  { icon: Send, title: "Delivery & Support", desc: "Launch your project and enjoy ongoing dedicated support." },
];

function Process() {
  return (
    <Section id="process">
      <div className="text-center max-w-2xl mx-auto">
        <SectionLabel>How We Work</SectionLabel>
        <h2 className="mt-5 font-display text-4xl sm:text-5xl font-bold">A simple <span className="text-gradient">4-step</span> process</h2>
      </div>
      <div className="mt-16 relative">
        <div className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative text-center"
              >
                <div className="relative mx-auto h-20 w-20">
                  <div className="absolute inset-0 rounded-full bg-primary-gradient blur-xl opacity-40 animate-pulse-glow" />
                  <div className="relative h-full w-full rounded-full glass-strong flex items-center justify-center">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="absolute -top-2 -right-2 h-7 w-7 rounded-full bg-primary-gradient text-primary-foreground text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </div>
                </div>
                <h3 className="mt-5 font-semibold text-lg">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

const projects = [
  { title: "Aurora Studio", tag: "Portfolio · Designer", gradient: "from-cyan-400 to-blue-600" },
  { title: "NovaFin", tag: "Landing · Fintech", gradient: "from-blue-500 to-indigo-600" },
  { title: "Atlas Resume", tag: "Resume Site · Engineer", gradient: "from-sky-400 to-cyan-500" },
  { title: "Lumen Agency", tag: "Website · Creative Studio", gradient: "from-cyan-500 to-purple-600" },
  { title: "PeakAI", tag: "SaaS Landing · AI Tool", gradient: "from-blue-400 to-cyan-400" },
  { title: "Vento Brand", tag: "Portfolio · Photographer", gradient: "from-indigo-500 to-cyan-500" },
];

function Portfolio() {
  return (
    <Section id="portfolio">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
        <div className="max-w-xl">
          <SectionLabel>Selected Work</SectionLabel>
          <h2 className="mt-5 font-display text-4xl sm:text-5xl font-bold">
            Recent <span className="text-gradient">projects</span> we shipped
          </h2>
        </div>
        <p className="text-muted-foreground max-w-md">A glimpse into the digital experiences we craft — pixel-perfect, performant, unforgettable.</p>
      </div>

      <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
            whileHover={{ y: -8, rotateX: 4, rotateY: -4 }}
            style={{ transformStyle: "preserve-3d" }}
            className="group relative aspect-[4/5] rounded-2xl glass overflow-hidden cursor-pointer"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${p.gradient} opacity-30 group-hover:opacity-60 transition-opacity`} />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/40 to-transparent" />
            <div className="absolute inset-0 grid-bg opacity-20" />
            {/* mock browser */}
            <div className="absolute top-6 left-6 right-6 rounded-lg glass-strong p-3">
              <div className="flex items-center gap-1.5">
                <div className="h-2 w-2 rounded-full bg-red-400/70" />
                <div className="h-2 w-2 rounded-full bg-yellow-400/70" />
                <div className="h-2 w-2 rounded-full bg-green-400/70" />
              </div>
            </div>
            <div className="absolute top-20 left-6 right-6 bottom-24 rounded-lg glass" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="text-xs uppercase tracking-widest text-primary">{p.tag}</div>
              <div className="mt-1 font-display text-2xl font-semibold flex items-center justify-between">
                {p.title}
                <ArrowRight className="h-5 w-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

const reasons = [
  { icon: DollarSign, title: "Affordable Pricing", desc: "Premium quality at startup-friendly rates with no hidden fees." },
  { icon: Zap, title: "Fast Delivery", desc: "Speed-obsessed workflow. Most projects ship in 7–14 days." },
  { icon: Sparkles, title: "Modern Design", desc: "Cutting-edge aesthetics aligned with 2025 design trends." },
  { icon: Smartphone, title: "Mobile Responsive", desc: "Flawless experience on every screen, every device." },
  { icon: HeadphonesIcon, title: "Dedicated Support", desc: "Real humans, real-time. We're here long after launch." },
  { icon: CheckCircle2, title: "Quality Guaranteed", desc: "Unlimited revisions until you're 100% in love with it." },
];

function WhyUs() {
  return (
    <Section id="why">
      <div className="grid lg:grid-cols-2 gap-12 items-start">
        <div className="lg:sticky lg:top-32">
          <SectionLabel>Why DEVZO</SectionLabel>
          <h2 className="mt-5 font-display text-4xl sm:text-5xl font-bold">
            The agency that <span className="text-gradient">delivers</span>.
          </h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            We blend design intuition with engineering rigor. Every pixel intentional, every interaction purposeful — built to convert and crafted to last.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          {reasons.map((r, i) => {
            const Icon = r.icon;
            return (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="rounded-2xl glass p-6 hover:border-primary/40 transition-colors group"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl glass-strong text-primary group-hover:glow-cyan transition-all">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-semibold">{r.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{r.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <Section id="contact">
      <div className="relative rounded-3xl glass-strong overflow-hidden p-8 sm:p-14">
        <div className="absolute -top-20 -left-20 h-80 w-80 rounded-full bg-primary/30 blur-[100px]" />
        <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-secondary/40 blur-[100px]" />
        <div className="relative grid lg:grid-cols-2 gap-10">
          <div>
            <SectionLabel>Let's Build</SectionLabel>
            <h2 className="mt-5 font-display text-4xl sm:text-5xl font-bold">
              Ready to <span className="text-gradient">stand out</span>?
            </h2>
            <p className="mt-5 text-muted-foreground">Send us a message or ping us on WhatsApp — we usually respond within minutes.</p>

            <div className="mt-8 space-y-4">
              <a href={WHATSAPP} target="_blank" rel="noopener" className="flex items-center gap-4 rounded-2xl glass p-4 hover:border-primary/50 transition-colors group">
                <div className="h-12 w-12 rounded-xl bg-primary-gradient grid place-items-center glow-cyan">
                  <MessageSquare className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">WhatsApp</div>
                  <div className="font-semibold text-foreground group-hover:text-primary transition-colors">+91 91506 88029</div>
                </div>
              </a>
              <div className="flex items-center gap-4 rounded-2xl glass p-4">
                <div className="h-12 w-12 rounded-xl glass-strong grid place-items-center text-primary">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Available</div>
                  <div className="font-semibold">Mon — Sat · 9am to 9pm IST</div>
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              const msg = `Hi DEVZO, I'm ${fd.get("name")}. ${fd.get("message")} (Email: ${fd.get("email")})`;
              window.open(`${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
              setSent(true);
              setTimeout(() => setSent(false), 4000);
            }}
            className="space-y-4"
          >
            {[
              { name: "name", placeholder: "Your name", type: "text" },
              { name: "email", placeholder: "Email address", type: "email" },
            ].map((f) => (
              <input
                key={f.name}
                required
                name={f.name}
                type={f.type}
                placeholder={f.placeholder}
                className="w-full rounded-xl glass px-5 py-3.5 text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-primary transition-colors"
              />
            ))}
            <textarea
              required
              name="message"
              rows={5}
              placeholder="Tell us about your project..."
              className="w-full rounded-xl glass px-5 py-3.5 text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-primary transition-colors resize-none"
            />
            <button type="submit" className="w-full rounded-xl bg-primary-gradient px-7 py-4 font-semibold text-primary-foreground glow-cyan hover:scale-[1.01] transition-transform">
              {sent ? "Opening WhatsApp…" : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-primary/10 px-5 sm:px-8 lg:px-16 py-10">
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-md bg-primary-gradient" />
          <span className="font-display font-bold tracking-widest">DEVZO</span>
        </div>
        <div className="text-sm text-muted-foreground">© {new Date().getFullYear()} DEVZO. Crafted with precision.</div>
        <div className="flex items-center gap-3 text-muted-foreground">
          <a href="#" aria-label="GitHub" className="hover:text-primary transition-colors"><Github className="h-5 w-5" /></a>
          <a href="#" aria-label="LinkedIn" className="hover:text-primary transition-colors"><Linkedin className="h-5 w-5" /></a>
          <a href={WHATSAPP} target="_blank" rel="noopener" aria-label="WhatsApp" className="hover:text-primary transition-colors"><MessageSquare className="h-5 w-5" /></a>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppFab() {
  return (
    <a
      href={WHATSAPP}
      target="_blank"
      rel="noopener"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 group"
    >
      <div className="absolute inset-0 rounded-full bg-green-400 blur-xl opacity-50 group-hover:opacity-80 animate-pulse-glow" />
      <div className="relative h-14 w-14 rounded-full grid place-items-center" style={{ background: "linear-gradient(135deg, #25D366, #128C7E)" }}>
        <svg viewBox="0 0 24 24" className="h-7 w-7 fill-white">
          <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.157 5.335 5.492 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l-.999 3.648 3.978-1.607zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/>
        </svg>
      </div>
    </a>
  );
}

export default function DevzoLanding() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1100);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="relative bg-[#050816] text-foreground min-h-screen overflow-x-hidden">
      <Loader done={!loading} />
      <Nav />
      <main>
        <Hero />
        <Services />
        <Process />
        <Portfolio />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
