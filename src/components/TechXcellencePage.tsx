import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Building2,
  ChevronDown,
  ExternalLink,
  HeartPulse,
  Leaf,
  Mail,
  MapPin,
  Orbit,
  Phone,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";


import heroImage from "@/assets/techxcellence-circuit-city.jpg";
import { Button } from "@/components/ui/button";

const eventTarget = new Date("2026-10-28T09:00:00+05:30").getTime();

const themes = [
  {
    number: "01",
    title: "Agriculture",
    icon: Leaf,
    description: "Smart farming, crop yield analytics, IoT monitoring, and rural access technology.",
  },
  {
    number: "02",
    title: "Education",
    icon: BookOpen,
    description: "Accessible EdTech, AI learning tools, gamified platforms, and practical skill building.",
  },
  {
    number: "03",
    title: "Healthcare",
    icon: HeartPulse,
    description: "Remote diagnostics, emergency response systems, and automated patient monitoring.",
  },
  {
    number: "04",
    title: "Smart Cities",
    icon: Building2,
    description: "Urban traffic, automated waste management, and clean-energy IoT for better cities.",
  },
];

const rules = [
  {
    title: "General Rules",
    content:
      "Teams must build their solution during the 24-hour event and follow the organizers’ announcements. Every participant must carry a valid college identity card.",
  },
  {
    title: "Submission Guidelines",
    content:
      "Each team must submit a working prototype, source repository, concise presentation, and supporting documentation before the announced deadline.",
  },
  {
    title: "Judging Criteria",
    content:
      "Entries are evaluated on originality, real-world impact, technical execution, usability, and the clarity of the final demonstration.",
  },
];

type Countdown = { days: string; hours: string; minutes: string; seconds: string };

function readCountdown(): Countdown {
  const remaining = Math.max(0, eventTarget - Date.now());
  return {
    days: String(Math.floor(remaining / 86_400_000)).padStart(2, "0"),
    hours: String(Math.floor((remaining / 3_600_000) % 24)).padStart(2, "0"),
    minutes: String(Math.floor((remaining / 60_000) % 60)).padStart(2, "0"),
    seconds: String(Math.floor((remaining / 1_000) % 60)).padStart(2, "0"),
  };
}

function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    let frame = 0;
    const particles: Array<{ x: number; y: number; vx: number; vy: number; life: number; cyan: boolean }> = [];

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * ratio;
      canvas.height = window.innerHeight * ratio;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const emit = (event: PointerEvent) => {
      for (let index = 0; index < 2; index += 1) {
        particles.push({
          x: event.clientX,
          y: event.clientY,
          vx: (Math.random() - 0.5) * 1.4,
          vy: (Math.random() - 0.5) * 1.4,
          life: 1,
          cyan: Math.random() > 0.48,
        });
      }
      if (particles.length > 70) particles.splice(0, particles.length - 70);
    };
    const draw = () => {
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.life -= 0.025;
        if (particle.life <= 0) {
          particles.splice(index, 1);
          return;
        }
        context.beginPath();
        context.arc(particle.x, particle.y, 2.4 * particle.life, 0, Math.PI * 2);
        context.fillStyle = particle.cyan
          ? `rgba(33, 213, 239, ${particle.life * 0.7})`
          : `rgba(255, 118, 45, ${particle.life * 0.7})`;
        context.shadowBlur = 12;
        context.shadowColor = particle.cyan ? "rgb(33, 213, 239)" : "rgb(255, 118, 45)";
        context.fill();
      });
      frame = window.requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", emit, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", emit);
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-50" aria-hidden="true" />;
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          element.classList.add("is-visible");
          observer.unobserve(element);
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const handleMove = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = ref.current;
    if (!card) return;
    const bounds = card.getBoundingClientRect();
    const rotateX = ((event.clientY - bounds.top) / bounds.height - 0.5) * -5;
    const rotateY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 5;
    card.style.setProperty("--tilt-x", `${rotateX}deg`);
    card.style.setProperty("--tilt-y", `${rotateY}deg`);
    card.style.setProperty("--glow-x", `${event.clientX - bounds.left}px`);
    card.style.setProperty("--glow-y", `${event.clientY - bounds.top}px`);
  }, []);
  const reset = useCallback(() => {
    ref.current?.style.setProperty("--tilt-x", "0deg");
    ref.current?.style.setProperty("--tilt-y", "0deg");
  }, []);

  return (
    <div ref={ref} onPointerMove={handleMove} onPointerLeave={reset} className={`tilt-card ${className}`}>
      {children}
    </div>
  );
}

function CountdownClock() {
  const [time, setTime] = useState<Countdown>({ days: "--", hours: "--", minutes: "--", seconds: "--" });
  useEffect(() => {
    setTime(readCountdown());
    const timer = window.setInterval(() => setTime(readCountdown()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="countdown-grid" aria-label="Countdown timer">
      {Object.entries(time).map(([label, value]) => (
        <div key={label} className="countdown-cell">
          <span>{value}</span>
          <small>{label}</small>
        </div>
      ))}
    </div>
  );
}

export function TechXcellencePage() {
  const [openRule, setOpenRule] = useState(0);

  return (
    <main className="event-shell">
      <ParticleField />
      <header>
</header>
     <section id="top" className="hero-section">
        <img src={heroImage} alt="Futuristic city connected by cyan and orange energy pathways" width={1920} height={1080} className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-content">
         {/* PASTE THE LOGOS CONTAINER HERE */}
<div style={{ position: 'absolute', top: 0, left: 0, width: '100%', zIndex: 100, padding: '20px 40px', boxSizing: 'border-box' }}>
  
  {/* Top Bar: 4 Logos & Clean Single Nav */}
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
    
    {/* LEFT SIDE: Two Logos */}
    <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
      <img src="/aiems.png" alt="Logo 1" style={{ height: '60px', width: 'auto', objectFit: 'contain' }} />
      <img src="/bagalkote.png" alt="Logo 2" style={{ height: '60px', width: 'auto', objectFit: 'contain' }} />
    </div>

    {/* MIDDLE: One Circular Logo */}
    

    {/* RIGHT SIDE: One Logo + SINGLE Nav Links + Register */}
    <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
      <img src="/" alt="" style={{ height: '60px', width: 'auto', objectFit: 'contain' }} />
      
      <nav style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <a href="#about" style={{ color: 'white', textDecoration: 'none', fontSize: '14px', letterSpacing: '1px' }}>ABOUT</a>
        <a href="#themes" style={{ color: 'white', textDecoration: 'none', fontSize: '14px', letterSpacing: '1px' }}>THEMES</a>
        <a href="#rules" style={{ color: 'white', textDecoration: 'none', fontSize: '14px', letterSpacing: '1px' }}>RULES</a>
        
        <Button asChild variant="eventOutline" size="sm">
          <a href="#register">Register</a>
        </Button>
      </nav>
    </div>

  </div>

  {/* College Name Full Line Underneath */}
  <div style={{ textAlign: 'center', width: '100%', marginTop: '20px' }}>
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '13px', letterSpacing: '2px', color: '#cccccc', marginBottom: '4px' }}>
      <Zap size={14} /> OFFICIAL COLLEGE EVENT
    </span>
    <h1 style={{ fontSize: '24px', fontWeight: '700', letterSpacing: '1px', margin: '4px 0', color: '#ffffff' }}>
      AMRUTHA INSTITUTE OF ENGINEERING AND MANAGEMENT SCIENCES
    </h1>
    <p style={{ fontSize: '14px', color: '#cccccc', margin: '2px 0' }}>BIDADIN, BENGALURU – 562109</p>
    <small style={{ fontSize: '12px', color: '#aaaaaa' }}>Recognized & Approved by Govt of Karnataka, AICTE and UGC, New Delhi &bull; Accredited by NAAC with B++</small>
  </div>

</div>


          <div className="hero-heading">
            <p className="event-kicker">PRESENTS <span>TECHXCELLENCE 2026</span> — NATIONAL LEVEL 24-HOUR HACKATHON</p>
            <h1>Tech<span>X</span>cellence <em>2026</em></h1>
            <p className="hero-subtitle">BRINGING TOGETHER INNOVATORS<br />TO TACKLE REAL CHALLENGES.</p>
          </div>

          <div className="hero-actions">
            <Button asChild variant="event" size="xl">
              <a href="#register">Register your team <ArrowRight /></a>
            </Button>
            <span>24 HOURS <i /> 4 TRACKS <i /> ONE MISSION</span>
          </div>

          <div className="countdown-wrap">
            <p><span /> Live event countdown</p>
            <CountdownClock />
          </div>
        </div>
        <a className="scroll-cue" href="#about" aria-label="Scroll to about">
          <ArrowDown />
        </a>
      </section>

      <section id="about" className="content-section">
        <Reveal className="section-heading">
          <p>01 / WHY WE BUILD</p>
          <h2>Ideas become <span>impact.</span></h2>
          <div className="heading-line" />
        </Reveal>
        <div className="about-grid">
          <Reveal>
            <TiltCard className="feature-card">
              <div className="card-icon"><Sparkles /></div>
              <p className="card-index">VISION / 01</p>
              <h3>Our Vision</h3>
              <p>Create a fearless arena where emerging technologists turn bold ideas into practical solutions for communities that need them.</p>
            </TiltCard>
          </Reveal>
          <Reveal>
            <TiltCard className="feature-card">
              <div className="card-icon card-icon-orange"><Target /></div>
              <p className="card-index">MISSION / 02</p>
              <h3>Our Mission</h3>
              <p>Connect diverse teams, mentors, and real challenges in one focused 24-hour sprint built around collaboration and measurable impact.</p>
            </TiltCard>
          </Reveal>
        </div>
      </section>

      <section id="themes" className="content-section themes-section">
        <Reveal className="section-heading">
          <p>02 / CHOOSE YOUR CHALLENGE</p>
          <h2>Four tracks. <span>Infinite outcomes.</span></h2>
          <div className="heading-line" />
        </Reveal>
        <div className="themes-grid">
          {themes.map((theme) => {
            const Icon = theme.icon;
            return (
              <Reveal key={theme.title}>
                <TiltCard className="theme-card">
                  <p className="theme-number">{theme.number}</p>
                  <Icon className="theme-icon" />
                  <h3>{theme.title}</h3>
                  <p>{theme.description}</p>
                  <span className="theme-link">EXPLORE THE TRACK <ArrowRight /></span>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section id="rules" className="content-section rules-layout">
        <Reveal className="section-heading rules-heading">
          <p>03 / BUILD FAIR. BUILD BOLD.</p>
          <h2>Rules of the <span>arena.</span></h2>
          <p className="section-copy">Clear expectations keep the focus where it belongs: on your ideas, your team, and the prototype you ship.</p>
        </Reveal>
        <Reveal className="rules-list">
          {rules.map((rule, index) => {
            const open = openRule === index;
            return (
              <div className={`rule-item ${open ? "is-open" : ""}`} key={rule.title}>
                <button type="button" onClick={() => setOpenRule(open ? -1 : index)} aria-expanded={open}>
                  <span>0{index + 1}</span>
                  <strong>{rule.title}</strong>
                  <ChevronDown />
                </button>
                <div className="rule-content"><p>{rule.content}</p></div>
              </div>
            );
          })}
        </Reveal>
      </section>

      <section id="register" className="register-section">
        <Reveal className="register-heading">
          <p>04 / SECURE YOUR SPOT</p>
          <h2>Register <span>your team.</span></h2>
          <p>Fill out the form below. Payment screenshots and details are automatically processed securely via Google Drive and Google Sheets.</p>
        </Reveal>
        <Reveal>
          <div className="text-center py-10">
  <a 
    href="https://forms.gle/uirqVLo4cnZekgeA7" 
    target="_blank" 
    rel="noopener noreferrer"
    className="inline-block bg-gradient-to-r from-amber-400 to-yellow-500 text-black font-bold text-xl px-8 py-4 rounded-xl shadow-lg hover:scale-105 transition-all"
  >
    Open Registration Form ↗
  </a>
</div>
        </Reveal>
      </section>

      <section className="contact-section">
     <div className="contact-links">
        <span><Mail /> techxcellence2026@gmail.com</span>
        <span><Phone /> Support number to be announced</span>
        <a 
          href="https://maps.google.com/?q=Amrutha+Institute+of+Engineering+and+Management+Sciences+Bidadi+Bengaluru" 
          target="_blank" 
          rel="noopener noreferrer"
          className="group flex items-center gap-2 text-gray-300 hover:text-amber-400 transition-all cursor-pointer"
          title="Open in Google Maps"
        >
          <MapPin className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" />
          <span className="underline underline-offset-4 decoration-amber-400/50 group-hover:decoration-amber-400">
            Bidadi, Bengaluru - 562109
          </span>
          <span className="text-xs text-amber-400/80 bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/20 group-hover:bg-amber-400 group-hover:text-black transition-all">
            View Map ↗
          </span>
        </a>
      </div>
    </section>

    <footer>
      <div className="brand-mark"><Orbit /><span>TX<span>26</span></span></div>
      <p>TECHXCELLENCE 2026 • AMRUTHA INSTITUTE OF ENGINEERING AND MANAGEMENT SCIENCES</p>
      <span>BUILT FOR THE BOLD.</span>
    </footer>
  </main>
);
}