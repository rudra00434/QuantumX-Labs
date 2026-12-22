              import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import GlobalParticleBackground from './components/GlobalParticleBackground';
import {
  ArrowDownRight,
  ArrowUpRight,
  Atom,
  BrainCircuit,
  Check,
  ChevronRight,
  CloudCog,
  Code2,
  Globe2,
  Layers3,
  Menu,
  Network,
  Orbit,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';

import './index.css';

const navItems = [
  ['About', '#about'],
  ['Capabilities', '#capabilities'],
  ['Work', '#work'],
  ['Process', '#process'],
  ['Research', '#research'],
];

const capabilities = [
  {
    no: '01',
    icon: BrainCircuit,
    title: 'Intelligence systems',
    text: 'Generative AI, agentic workflows, and machine intelligence that turn complex inputs into clear next moves.',
    tags: ['AI / ML', 'AGENTS'],
  },
  {
    no: '02',
    icon: Code2,
    title: 'Digital products',
    text: 'Full-stack products engineered around the people who use them — fast, considered, and built to compound.',
    tags: ['WEB', 'PLATFORM'],
  },
  {
    no: '03',
    icon: CloudCog,
    title: 'Cloud architecture',
    text: 'Resilient infrastructure and data foundations that make growth feel less like a risk and more like a design choice.',
    tags: ['CLOUD', 'DATA'],
  },
  {
    no: '04',
    icon: ShieldCheck,
    title: 'Trust by design',
    text: 'Security-minded engineering, observability, and thoughtful constraints from the first commit onward.',
    tags: ['SECURITY', 'SYSTEMS'],
  },
];

const projects = [
  {
    label: 'Intelligence / 01',
    title: 'A new operating layer for complex work.',
    copy: 'A decision intelligence concept for teams navigating dense, high-stakes information.',
    accent: 'cyan',
    metric: '03.4x',
    metricLabel: 'faster signal discovery',
  },
  {
    label: 'Interface / 02',
    title: 'Making the invisible legible.',
    copy: 'A visual language for real-time systems — translating motion, scale, and state into something human.',
    accent: 'amber',
    metric: '84%',
    metricLabel: 'less cognitive load',
  },
];

/* =========================================
   QUANTUMX — PURPLE AURA CURSOR
========================================= */

function CursorParticles() {
  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!finePointer || reducedMotion) return undefined;

    const canvas = document.createElement('canvas');
    canvas.className = 'aura-cursor-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      canvas.remove();
      return undefined;
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    let frameId = 0;
    let lastSparkleAt = 0;

    const trail = [];
    const sparkles = [];
    const MAX_TRAIL = 90;
    const MAX_SPARKLES = 100;

    const mouse = {
      x: -1000,
      y: -1000,
      previousX: null,
      previousY: null,
      active: false,
    };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function addTrail(x, y) {
      trail.push({
        x,
        y,
        radius: 12 + Math.random() * 17,
        life: 1,
        decay: 0.009 + Math.random() * 0.008,
        driftX: (Math.random() - 0.5) * 0.65,
        driftY: (Math.random() - 0.5) * 0.65,
        phase: Math.random() * Math.PI * 2,
      });

      if (trail.length > MAX_TRAIL) trail.shift();
    }

    function addSparkle(x, y) {
      sparkles.push({
        x: x + (Math.random() - 0.5) * 35,
        y: y + (Math.random() - 0.5) * 35,
        radius: Math.random() * 2.2 + 0.7,
        life: 1,
        decay: 0.012 + Math.random() * 0.018,
        vx: (Math.random() - 0.5) * 1.1,
        vy: (Math.random() - 0.5) * 1.1,
      });

      if (sparkles.length > MAX_SPARKLES) sparkles.shift();
    }

    function handlePointerMove(event) {
      if (event.pointerType === 'touch') return;

      const x = event.clientX;
      const y = event.clientY;
      mouse.x = x;
      mouse.y = y;
      mouse.active = true;

      if (mouse.previousX === null || mouse.previousY === null) {
        mouse.previousX = x;
        mouse.previousY = y;
        addTrail(x, y);
        return;
      }

      const dx = x - mouse.previousX;
      const dy = y - mouse.previousY;
      const distance = Math.hypot(dx, dy);
      const steps = Math.min(Math.max(Math.ceil(distance / 5), 1), 12);

      for (let i = 1; i <= steps; i += 1) {
        const t = i / steps;
        const px = mouse.previousX + dx * t;
        const py = mouse.previousY + dy * t;
        addTrail(px, py);

        if (Math.random() > 0.45) addSparkle(px, py);
      }

      if (distance > 35) {
        for (let i = 0; i < 3; i += 1) addSparkle(x, y);
      }

      mouse.previousX = x;
      mouse.previousY = y;
    }

    function handlePointerLeave() {
      mouse.active = false;
    }

    function handleWindowBlur() {
      mouse.active = false;
      mouse.previousX = null;
      mouse.previousY = null;
    }

    function drawAura(point, time) {
      const pulse = 1 + Math.sin(point.phase + time * 0.002) * 0.08;
      const radius = point.radius * point.life * pulse;
      if (radius < 1) return;

      const gradient = ctx.createRadialGradient(
        point.x, point.y, 0,
        point.x, point.y, radius * 2.4
      );
      const opacity = point.life * 0.22;
      gradient.addColorStop(0, `rgba(205, 133, 255, ${opacity})`);
      gradient.addColorStop(0.35, `rgba(151, 65, 255, ${opacity * 0.85})`);
      gradient.addColorStop(0.7, `rgba(112, 42, 230, ${opacity * 0.3})`);
      gradient.addColorStop(1, 'rgba(91, 40, 190, 0)');

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(point.x, point.y, radius * 2.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(151, 70, 255, ${point.life * 0.075})`;
      ctx.fill();
    }

    function drawSparkles() {
      ctx.save();
      ctx.shadowBlur = 13;
      ctx.shadowColor = '#a855f7';

      for (let i = sparkles.length - 1; i >= 0; i -= 1) {
        const particle = sparkles[i];
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.life -= particle.decay;

        if (particle.life <= 0) {
          sparkles.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(202, 153, 255, ${particle.life})`;
        ctx.fill();
      }

      ctx.restore();
    }

    function drawCursor() {
      if (!mouse.active) return;

      const glow = ctx.createRadialGradient(
        mouse.x, mouse.y, 1,
        mouse.x, mouse.y, 75
      );
      glow.addColorStop(0, 'rgba(190, 100, 255, 0.42)');
      glow.addColorStop(0.3, 'rgba(143, 55, 255, 0.20)');
      glow.addColorStop(1, 'rgba(111, 30, 220, 0)');

      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 75, 0, Math.PI * 2);
      ctx.fill();

      // Draw a custom pointer arrow over the aura.
      ctx.save();
      ctx.translate(mouse.x, mouse.y);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 31);
      ctx.lineTo(9, 23);
      ctx.lineTo(18, 42);
      ctx.lineTo(24, 39);
      ctx.lineTo(15, 20);
      ctx.lineTo(29, 19);
      ctx.closePath();
      ctx.shadowBlur = 22;
      ctx.shadowColor = '#a855f7';
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = '#d8b4fe';
      ctx.stroke();
      ctx.restore();
    }

    function animate(time) {
      ctx.clearRect(0, 0, width, height);

      for (let i = trail.length - 1; i >= 0; i -= 1) {
        const point = trail[i];
        point.x += point.driftX;
        point.y += point.driftY;
        point.phase += 0.025;
        point.life -= point.decay;

        if (point.life <= 0) {
          trail.splice(i, 1);
          continue;
        }

        drawAura(point, time);
      }

      drawSparkles();
      drawCursor();
      frameId = window.requestAnimationFrame(animate);
    }

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('blur', handleWindowBlur);

    frameId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('blur', handleWindowBlur);
      canvas.remove();
    };
  }, []);

  return null;
}

function App() {
  const [path, setPath] = useState(window.location.pathname);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);

    const onScroll = () => {
      document.body.classList.toggle('is-scrolled', window.scrollY > 20);
    };

    window.addEventListener('popstate', onPop);
    window.addEventListener('scroll', onScroll, { passive: true });

    onScroll();

    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll('.reveal').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [path]);

  const navigate = (href) => {
    if (href.startsWith('#')) {
      if (path !== '/') {
        window.history.pushState({}, '', '/');
        setPath('/');
      }

      setMenuOpen(false);

      window.setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({
          behavior: 'smooth',
        });
      }, 20);

      return;
    }

    window.history.pushState({}, '', href);
    setPath(href);
    setMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const showToast = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 3800);
  };

  return (
    <>
      <GlobalParticleBackground />
      <CursorParticles />

      <Nav
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        navigate={navigate}
      />

      {path === '/' ? (
        <Home navigate={navigate} showToast={showToast} />
      ) : (
        <InnerPage
          path={path}
          navigate={navigate}
          showToast={showToast}
        />
      )}

      {toast && (
        <div className="toast" role="status">
          <Check size={16} />
          {toast}
        </div>
      )}
    </>
  );
}

/* =========================================
   NAVIGATION
========================================= */

function Nav({ menuOpen, setMenuOpen, navigate }) {
  return (
    <header className="site-nav">
      <button
        className="brand"
        onClick={() => navigate('/')}
        aria-label="QuantumX Labs home"
      >
        <img
          className="brand-logo"
          src="/quantumx-labs-logo-navbar.jpg"
          alt="QuantumX Labs"
          width="178"
          height="50"
          decoding="async"
          draggable="false"
        />
      </button>

      <nav
        className={menuOpen ? 'nav-links open' : 'nav-links'}
        aria-label="Primary navigation"
      >
        {navItems.map(([label, href]) => (
          <a
            key={label}
            href={href}
            onClick={(e) => {
              e.preventDefault();
              navigate(href);
            }}
          >
            {label}
          </a>
        ))}

        <a
          href="/services"
          onClick={(e) => {
            e.preventDefault();
            navigate('/services');
          }}
        >
          Services <span className="nav-dot" />
        </a>
      </nav>

      <button
        className="nav-cta"
        onClick={() => navigate('#contact')}
      >
        Let’s talk <ArrowUpRight size={15} />
      </button>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
}

/* =========================================
   HOME PAGE
========================================= */

function Home({ navigate, showToast }) {
  return (
    <main>
      <section className="hero section-pad">
        <div className="hero-gridline" />

        <div className="hero-copy reveal">
          <p className="eyebrow">
            <span className="pulse-dot" />
            Independent technology studio
            <span className="eyebrow-slash">/</span>
            2026
          </p>

          <h1>
            Engineering
            <br />
            <span>intelligence</span>
            <br />
            for tomorrow.
          </h1>

          <p className="hero-intro">
            We transform ambitious ideas into intelligent digital
            experiences through engineering, innovation, and
            next-generation technologies.
          </p>

          <div className="hero-actions">
            <button
              className="button button-primary"
              onClick={() => navigate('#capabilities')}
            >
              Explore capabilities
              <ArrowDownRight size={17} />
            </button>

            <button
              className="text-button"
              onClick={() => navigate('#contact')}
            >
              Start a conversation
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>

        <QuantumVisual />

        <div className="hero-foot reveal">
          <span>Scroll to explore</span>
          <span className="line" />
          <span>01 / 07</span>
        </div>
      </section>

      <div className="ticker" aria-label="QuantumX Labs focus areas">
        <div className="ticker-track">
          INTELLIGENT SYSTEMS <i>✦</i> DIGITAL PRODUCTS <i>✦</i>
          RESEARCH &amp; EMERGENCE <i>✦</i> INTELLIGENT SYSTEMS
          <i>✦</i> DIGITAL PRODUCTS <i>✦</i> RESEARCH &amp; EMERGENCE
          <i>✦</i>
        </div>
      </div>

      {/* ABOUT SECTION */}

      <section id="about" className="section-pad about-section">
        <SectionKicker index="02" label="The premise" />

        <div className="about-layout">
          <h2 className="display reveal">
            Beyond technology.
            <br />
            <em>Into possibility.</em>
          </h2>

          <div className="about-body reveal">
            <p>
              QuantumX Labs is a small, sharp studio for ideas that
              deserve more than a proof of concept. We pair engineering
              rigour with an instinct for what’s next — turning
              uncertainty into systems people can actually use.
            </p>

            <p className="muted">
              Our work lives at the edge of software, intelligence,
              and the human imagination. The output is not noise.
              It’s momentum.
            </p>

            <button
              className="circle-link"
              onClick={() => navigate('/about')}
              aria-label="Learn about QuantumX Labs"
            >
              <ArrowUpRight />
            </button>
          </div>
        </div>

        <div className="signal-bar reveal">
          <span>Signal / 02</span>

          <div>
            <span className="signal-active" />
            <span />
            <span />
            <span />
            <span />
          </div>

          <span>Building the new normal</span>
        </div>
      </section>

      {/* CAPABILITIES */}

      <section
        id="capabilities"
        className="section-pad capabilities-section"
      >
        <SectionKicker index="03" label="What we engineer" />

        <div className="section-heading-row">
          <h2 className="display reveal">
            Intelligence,
            <br />
            <em>made useful.</em>
          </h2>

          <p className="section-note reveal">
            The hard part isn’t having an idea.
            <br />
            It’s giving it a nervous system.
          </p>
        </div>

        <div className="capability-grid">
          {capabilities.map((item) => (
            <CapabilityCard key={item.no} {...item} />
          ))}
        </div>
      </section>

      {/* TECHNOLOGY ECOSYSTEM */}

      <section className="section-pad ecosystem-section">
        <SectionKicker index="04" label="Our stack" />

        <div className="ecosystem-grid">
          <div className="ecosystem-copy reveal">
            <h2 className="display">
              The tools change.
              <br />
              <em>The standard doesn’t.</em>
            </h2>

            <p>
              We work with a modern, composable stack — choosing the
              right primitives for the problem, not the trend of
              the week.
            </p>

            <div className="stack-labels">
              <span>React</span>
              <span>Python</span>
              <span>TypeScript</span>
              <span>Postgres</span>
              <span>AWS</span>
              <span>OpenAI</span>
            </div>
          </div>

          <div className="stack-orbit reveal">
            <div className="orbit-ring ring-a" />
            <div className="orbit-ring ring-b" />

            <div className="stack-core">
              <Atom size={28} />
              <span>
                QX
                <br />
                <small>CORE</small>
              </span>
            </div>

            <span className="orbit-chip chip-a">AI / ML</span>
            <span className="orbit-chip chip-b">DATA</span>
            <span className="orbit-chip chip-c">CLOUD</span>
          </div>
        </div>
      </section>

      {/* PROJECTS */}

      <section id="work" className="section-pad work-section">
        <SectionKicker index="05" label="Selected thinking" />

        <div className="section-heading-row">
          <h2 className="display reveal">
            Innovation
            <br />
            <em>in action.</em>
          </h2>

          <button
            className="text-button reveal"
            onClick={() => navigate('/projects')}
          >
            View all work
            <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <ProjectCard key={project.label} {...project} />
          ))}
        </div>
      </section>

      {/* PROCESS */}

      <section id="process" className="section-pad process-section">
        <SectionKicker index="06" label="The approach" />

        <div className="process-layout">
          <h2 className="display reveal">
            From signal
            <br />
            <em>to system.</em>
          </h2>

          <div className="process-list">
            {[
              'Discover',
              'Research',
              'Architect',
              'Engineer',
              'Validate',
              'Evolve',
            ].map((step, i) => (
              <div className="process-step reveal" key={step}>
                <span>0{i + 1}</span>
                <strong>{step}</strong>
                <ChevronRight size={17} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESEARCH */}

      <section id="research" className="section-pad research-section">
        <div className="research-panel reveal">
          <div className="research-copy">
            <SectionKicker
              index="07"
              label="Open questions"
              light
            />

            <h2 className="display">
              Exploring
              <br />
              <em>what’s next.</em>
            </h2>

            <p>
              We’re interested in the space between what technology
              can do and what it should mean. That’s where the useful
              questions live.
            </p>

            <button
              className="button button-light"
              onClick={() => navigate('/research')}
            >
              Enter the lab
              <ArrowUpRight size={17} />
            </button>
          </div>

          <div className="research-map" aria-hidden="true">
            <div className="map-grid" />

            <div className="map-node node-1">
              AGENTIC
              <br />
              <small>SYSTEMS</small>
            </div>

            <div className="map-node node-2">
              QUANTUM
              <br />
              <small>COMPUTING</small>
            </div>

            <div className="map-node node-3">
              MACHINE
              <br />
              <small>LEARNING</small>
            </div>

            <div className="map-line line-1" />
            <div className="map-line line-2" />
            <div className="map-line line-3" />

            <div className="map-core">
              <Orbit />
            </div>
          </div>
        </div>
      </section>

      {/* MANIFESTO */}

      <section className="section-pad manifesto-section">
        <SectionKicker index="08" label="Why QuantumX" />

        <div className="manifesto-layout">
          <h2 className="display reveal">
            Better futures
            <br />
            <em>need better engineering.</em>
          </h2>

          <div className="manifesto-points reveal">
            {[
              'Engineering-first, always.',
              'Curious by default.',
              'Clarity over complexity.',
              'Built to keep becoming.',
            ].map((point) => (
              <div key={point}>
                <Check size={16} />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactSection showToast={showToast} />

      <Footer navigate={navigate} />
    </main>
  );
}

/* =========================================
   QUANTUM VISUAL
========================================= */

function QuantumVisual() {
  return (
    <div
      className="quantum-visual reveal"
      aria-label="Abstract visualization of an intelligent system"
    >
      <div className="visual-caption top">
        QX / FIELD STUDY
        <br />
        <span>INTELLIGENCE IN MOTION</span>
      </div>

      <div className="visual-caption side">01 — 07</div>

      <div className="quantum-halo halo-one" />
      <div className="quantum-halo halo-two" />

      <div className="quantum-orb">
        <div className="orb-core">
          <span>Q</span>
          <i />
        </div>

        <div className="orb-slice" />
      </div>

      <div className="visual-tag tag-one">
        <span className="tag-dot" />
        NEURAL LAYER <b>84.3</b>
      </div>

      <div className="visual-tag tag-two">
        SYSTEM STATE <b>ACTIVE</b>
      </div>

      <div className="axis axis-x" />
      <div className="axis axis-y" />
    </div>
  );
}

/* =========================================
   REUSABLE COMPONENTS
========================================= */

function SectionKicker({ index, label, light = false }) {
  return (
    <div
      className={
        light
          ? 'section-kicker light'
          : 'section-kicker'
      }
    >
      <span>{index}</span>
      <i />
      {label}
    </div>
  );
}

function CapabilityCard({
  no,
  icon: Icon,
  title,
  text,
  tags,
}) {
  return (
    <article className="capability-card reveal">
      <div className="card-top">
        <span>{no}</span>
        <Icon size={21} strokeWidth={1.5} />
      </div>

      <h3>{title}</h3>

      <p>{text}</p>

      <div className="card-bottom">
        <div>
          {tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <ArrowUpRight size={17} />
      </div>
    </article>
  );
}

function ProjectCard({
  label,
  title,
  copy,
  accent,
  metric,
  metricLabel,
}) {
  return (
    <article className={`project-card ${accent} reveal`}>
      <div className="project-art">
        <div className="art-noise" />
        <div className="project-scan" />

        <div className="project-glyph">
          {accent === 'cyan' ? (
            <Network size={64} strokeWidth={0.8} />
          ) : (
            <Layers3 size={64} strokeWidth={0.8} />
          )}
        </div>

        <span className="art-label">
          {accent === 'cyan'
            ? 'SIGNAL / 01'
            : 'SURFACE / 02'}
        </span>
      </div>

      <div className="project-meta">
        <span className="eyebrow">{label}</span>

        <h3>{title}</h3>

        <p>{copy}</p>

        <div className="project-stat">
          <strong>{metric}</strong>
          <span>{metricLabel}</span>
        </div>

        <button className="text-button">
          Read the thinking
          <ArrowUpRight size={15} />
        </button>
      </div>
    </article>
  );
}

/* =========================================
   CONTACT SECTION
========================================= */

function ContactSection({ showToast }) {
  const [submitted, setSubmitted] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('Message received — we’ll be in touch.');
  };

  return (
    <section
      id="contact"
      className="contact-section section-pad"
    >
      <div className="contact-wrap">
        <div className="contact-copy reveal">
          <SectionKicker index="09" label="Your next move" />

          <h2 className="display">
            Have an
            <br />
            <em>ambitious idea?</em>
          </h2>

          <p>
            Let’s turn your next big idea into something extraordinary.
          </p>

          <a
            href="mailto:hello@quantumxlabs.example"
            className="contact-email"
          >
            hello@quantumxlabs.example
            <ArrowUpRight size={16} />
          </a>
        </div>

        <form
          className="contact-form reveal"
          onSubmit={submit}
        >
          {submitted ? (
            <div className="form-success">
              <Check size={26} />

              <h3>Signal received.</h3>

              <p>
                Thanks for reaching out. This demo form is ready
                to connect to your backend.
              </p>

              <button
                type="button"
                className="text-button"
                onClick={() => setSubmitted(false)}
              >
                Send another
                <ArrowUpRight size={15} />
              </button>
            </div>
          ) : (
            <>
              <Field
                label="Your name"
                type="text"
                placeholder="Ada Lovelace"
                required
              />

              <Field
                label="Work email"
                type="email"
                placeholder="ada@company.com"
                required
              />

              <Field
                label="What are we building?"
                type="text"
                placeholder="A new intelligence layer for…"
                required
              />

              <button
                className="button button-primary submit-button"
                type="submit"
              >
                Send the signal
                <Send size={16} />
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}

function Field({ label, ...props }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input {...props} />
    </label>
  );
}

/* =========================================
   FOOTER
========================================= */

function Footer({ navigate }) {
  return (
    <footer className="footer section-pad">
      <div className="footer-top">
        <div>
          <button
            className="brand footer-brand"
            onClick={() => navigate('/')}
            aria-label="QuantumX Labs home"
          >
            <img
              className="brand-logo"
              src="/quantumx-labs-logo-navbar.jpg"
              alt="QuantumX Labs"
              width="178"
              height="50"
              loading="lazy"
              decoding="async"
              draggable="false"
            />
          </button>

          <p className="footer-note">
            Engineering intelligence
            <br />
            for tomorrow.
          </p>
        </div>

        <div className="footer-columns">
          <div>
            <span className="footer-label">Explore</span>

            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                navigate('#about');
              }}
            >
              About
            </a>

            <a
              href="#capabilities"
              onClick={(e) => {
                e.preventDefault();
                navigate('#capabilities');
              }}
            >
              Capabilities
            </a>

            <a
              href="/projects"
              onClick={(e) => {
                e.preventDefault();
                navigate('/projects');
              }}
            >
              Work
            </a>
          </div>

          <div>
            <span className="footer-label">Connect</span>

            <a href="mailto:hello@quantumxlabs.example">
              Email us
            </a>

            <a
              href="/careers"
              onClick={(e) => {
                e.preventDefault();
                navigate('/careers');
              }}
            >
              Careers
            </a>

            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigate('/contact');
              }}
            >
              Contact
            </a>
          </div>

          <div>
            <span className="footer-label">Elsewhere</span>

            <a
              href="https://www.linkedin.com/company/quantumx-labs-in/home"
              target="_blank"
              rel="noreferrer"
            >
              <Globe2 size={14} /> LinkedIn
            </a>

            <a
              href="https://github.com/QuantumX-Labs"
              target="_blank"
              rel="noreferrer"
            >
              <Globe2 size={14} /> GitHub
            </a>
            <a
              href="https://x.com/QuantumXLabsin"
              target="_blank"
              rel="noreferrer"
            >
              <Globe2 size={14} /> Twitter
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 QuantumX Labs</span>

        <span className="footer-legal">
          <a
            href="/privacy"
            onClick={(e) => {
              e.preventDefault();
              navigate('/privacy');
            }}
          >
            Privacy
          </a>

          <a
            href="/terms"
            onClick={(e) => {
              e.preventDefault();
              navigate('/terms');
            }}
          >
            Terms
          </a>

          <span>
            Made for the edge of possible
            <Sparkles size={13} />
          </span>
        </span>
      </div>
    </footer>
  );
}

/* =========================================
   INNER PAGES
========================================= */

function InnerPage({ path, navigate, showToast }) {
  const key = path.replace('/', '') || '404';

  const content = {
    about: [
      'A studio for the edge of possible.',
      'We’re a technology studio that helps ambitious teams make the leap from idea to intelligent system. Our practice brings research, product, and engineering into the same room.',
      ['Vision', 'Build technology that gives people more agency, not less.'],
      ['Mission', 'Make complex systems feel clear, useful, and distinctly human.'],
    ],

    services: [
      'Capabilities with a point of view.',
      'From agentic workflows to resilient cloud foundations, we build the systems that make new ideas real.',
      ['Intelligence systems', 'Digital products'],
      ['Cloud architecture', 'Trust by design'],
    ],

    projects: [
      'Selected work / selected thinking.',
      'A small collection of concepts and systems exploring what software can become when design and engineering move as one.',
      ['Signal layer', 'Decision intelligence'],
      ['System surface', 'Real-time interfaces'],
    ],

    research: [
      'Questions before answers.',
      'We explore the seams between intelligence, interfaces, and the infrastructure underneath them.',
      ['Agentic systems', 'Quantum computing'],
      ['Machine learning', 'Intelligent automation'],
    ],

    careers: [
      'Build what comes next.',
      'We’re always interested in people who care about the why as much as the how. This is a placeholder for open roles and internships.',
      ['Open roles', 'Coming soon'],
      ['Internships', 'Coming soon'],
    ],

    contact: [
      'Let’s make a signal.',
      'Tell us what you’re trying to make, understand, or change. The form below is ready to connect to a real API.',
      ['Your next move', 'Start a conversation'],
      ['hello@quantumxlabs.example', 'Placeholder contact'],
    ],

    privacy: [
      'Privacy, plainly.',
      'This placeholder policy will be replaced with your approved privacy terms before publication.',
      ['Data collection', 'Transparent and minimal'],
      ['Your choices', 'Always respected'],
    ],

    terms: [
      'Terms of use.',
      'This placeholder terms page will be replaced with your approved legal copy before publication.',
      ['Use of this site', 'Responsible and respectful'],
      ['Questions', 'Contact the studio'],
    ],
  };

  const data = content[key];

  if (!data) {
    return (
      <>
        <section className="inner-hero section-pad">
          <SectionKicker index="404" label="Not found" />

          <h1 className="display">
            This signal
            <br />
            <em>doesn’t exist.</em>
          </h1>

          <p>Let’s get you back to something useful.</p>

          <button
            className="button button-primary"
            onClick={() => navigate('/')}
          >
            Return home
            <ArrowUpRight size={16} />
          </button>
        </section>

        <Footer navigate={navigate} />
      </>
    );
  }

  return (
    <>
      <section className="inner-hero section-pad">
        <SectionKicker
          index="00"
          label={key === 'about' ? 'The studio' : key}
        />

        <h1 className="display">{data[0]}</h1>

        <p>{data[1]}</p>
      </section>

      <section className="section-pad inner-content">
        <div className="inner-grid">
          {data.slice(2).map((item, i) => (
            <div className="inner-card reveal" key={item[0]}>
              <span>0{i + 1}</span>
              <h2>{item[0]}</h2>
              <p>{item[1]}</p>
            </div>
          ))}
        </div>

        {key === 'contact' && (
          <div className="inner-contact">
            <ContactSection showToast={showToast} />
          </div>
        )}

        {key === 'careers' && (
          <div className="form-shell">
            <ContactSection showToast={showToast} />
          </div>
        )}
      </section>

      <Footer navigate={navigate} />
    </>
  );
}

/* =========================================
   APPLICATION ENTRY POINT
========================================= */

createRoot(document.getElementById('root')).render(<App />);