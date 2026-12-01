import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Link, useLocation } from 'wouter';
import { BookingTrigger } from '@/components/booking';

export function Logo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="-100 -100 200 200" aria-hidden="true">
      <defs>
        <linearGradient id="nvLg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d9a441" />
          <stop offset="1" stopColor="#c2643c" />
        </linearGradient>
      </defs>
      <circle r="84" fill="url(#nvLg)" />
      <g className="nv-spokes" stroke="#f8f5ef" strokeWidth="12">
        {[0, 72, 144, 216, 288].map((r) => (
          <line key={r} x1="26" y1="10" x2="26" y2="-95" transform={`rotate(${r})`} />
        ))}
      </g>
    </svg>
  );
}

export function Check({ color = '#1d6f70' }: { color?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: 'none', marginTop: 4 }}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export function Cross() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a23c1c" strokeWidth="3" strokeLinecap="round" aria-hidden="true" style={{ flex: 'none', marginTop: 4 }}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

const NAV = [
  { href: '/how-it-works', label: 'How it works' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/security', label: 'Security' },
  { href: '/about', label: 'About' },
];

export function Header() {
  const [loc] = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [loc]);
  return (
    <header className="nv-wrap" style={{ paddingTop: 20, paddingBottom: 20, position: 'relative', zIndex: 20 }}>
      <div className="flex items-center justify-between gap-4">
        <Link href="/" className="nv-logo-spin flex items-center gap-[10px] no-underline" style={{ color: 'var(--nv-ink)' }} data-testid="link-home">
          <Logo />
          <span className="nv-display" style={{ fontSize: 24, letterSpacing: '-0.02em' }}>Nelvami</span>
        </Link>
        <nav aria-label="Main" className="hidden md:flex items-center gap-[26px]" style={{ fontSize: 15 }}>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} data-testid={`link-nav-${n.href.slice(1)}`}
              style={{ color: loc === n.href ? 'var(--nv-ink)' : 'var(--nv-ink2)', fontWeight: loc === n.href ? 600 : 400, textDecoration: 'none' }}>
              {n.label}
            </Link>
          ))}
          <a href={`${import.meta.env.BASE_URL}demo/`} style={{ color: 'var(--nv-ink2)', textDecoration: 'none' }}>Try the demo</a>
          <BookingTrigger className="nv-pill-dark" style={{ padding: '11px 18px' }} testId="button-nav-book">Show me how it works</BookingTrigger>
        </nav>
        <button type="button" className="md:hidden flex items-center justify-center" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}
          onClick={() => setOpen((o) => !o)} data-testid="button-menu"
          style={{ width: 46, height: 46, borderRadius: 999, border: '1px solid var(--nv-line)', background: 'var(--nv-card)', color: 'var(--nv-ink)' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <nav aria-label="Mobile" className="md:hidden nv-rise nv-card" style={{ marginTop: 14, padding: 10, display: 'flex', flexDirection: 'column', boxShadow: '0 14px 40px rgba(28,35,38,0.10)' }}>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} style={{ padding: '14px 14px', borderRadius: 12, color: 'var(--nv-ink)', fontWeight: loc === n.href ? 600 : 500, textDecoration: 'none', background: loc === n.href ? 'var(--nv-mint)' : 'transparent' }}>
              {n.label}
            </Link>
          ))}
          <a href={`${import.meta.env.BASE_URL}demo/`} style={{ padding: '14px', color: 'var(--nv-ink)', textDecoration: 'none' }}>Try the demo</a>
          <BookingTrigger className="nv-pill-dark" style={{ padding: '14px 18px', textAlign: 'center', marginTop: 6 }} testId="button-mobile-book" onActivate={() => setOpen(false)}>Show me how it works</BookingTrigger>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  const l = { color: 'var(--nv-mute)', textDecoration: 'none' };
  return (
    <footer style={{ borderTop: '1px solid var(--nv-line)' }}>
      <div className="nv-wrap flex flex-wrap justify-between" style={{ paddingTop: 40, paddingBottom: 40, gap: 32, fontSize: 14, color: 'var(--nv-mute)' }}>
        <div className="flex flex-col" style={{ gap: 6, maxWidth: 320 }}>
          <span className="nv-display" style={{ fontSize: 20, color: 'var(--nv-ink)', letterSpacing: '-0.02em' }}>Nelvami</span>
          <span>One chat for all your accounts payable. Built in Canada for Canadian property managers.</span>
        </div>
        <div className="flex flex-wrap" style={{ gap: 48 }}>
          <div className="flex flex-col" style={{ gap: 8 }}>
            <strong style={{ color: 'var(--nv-ink)' }}>Product</strong>
            <Link href="/how-it-works" style={l}>How it works</Link>
            <Link href="/pricing" style={l}>Pricing</Link>
            <Link href="/security" style={l}>Security</Link>
          </div>
          <div className="flex flex-col" style={{ gap: 8 }}>
            <strong style={{ color: 'var(--nv-ink)' }}>Company</strong>
            <Link href="/about" style={l}>About</Link>
            <BookingTrigger style={{ ...l, background: 'none', padding: 0, textAlign: 'left' }} testId="button-footer-book">Book a call</BookingTrigger>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function Reveal({ children, delay = 0, className = '', style }: { children: ReactNode; delay?: number; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setIn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setIn(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`nv-reveal ${inView ? 'is-in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms`, ...style }}>
      {children}
    </div>
  );
}

export function PageIntro({ tag, title, sub }: { tag: string; title: string; sub: string }) {
  return (
    <section className="flex flex-col items-center text-center" style={{ maxWidth: 900, margin: '0 auto', padding: 'clamp(40px,7vw,72px) 24px 56px', gap: 18 }}>
      <span className="nv-rise" style={{ fontSize: 14, fontWeight: 600, color: 'var(--nv-rust)', background: 'var(--nv-peach)', padding: '6px 14px', borderRadius: 999 }}>{tag}</span>
      <h1 className="nv-display nv-rise" style={{ margin: 0, fontSize: 'clamp(38px,6.4vw,60px)', lineHeight: 1.04, letterSpacing: '-0.04em', animationDelay: '80ms' }}>{title}</h1>
      <p className="nv-rise" style={{ margin: 0, fontSize: 'clamp(17px,2vw,20px)', color: 'var(--nv-body)', maxWidth: 660, textWrap: 'balance', animationDelay: '160ms' }}>{sub}</p>
    </section>
  );
}

export function H2({ children, size = 44, style }: { children: ReactNode; size?: number; style?: CSSProperties }) {
  return <h2 className="nv-display" style={{ margin: 0, fontSize: `clamp(30px, 5vw, ${size}px)`, lineHeight: 1.08, ...style }}>{children}</h2>;
}

export function SimpleCard({ title, body, tag, tagColor, size = 21 }: { title: string; body: string; tag?: string; tagColor?: string; size?: number }) {
  return (
    <div className="nv-card nv-lift flex flex-col h-full" style={{ padding: 28, gap: 10 }}>
      {tag && <span style={{ fontSize: 14, fontWeight: 600, color: tagColor }}>{tag}</span>}
      <h3 style={{ margin: 0, fontSize: size, fontWeight: 600 }}>{title}</h3>
      <p style={{ margin: 0, color: 'var(--nv-body)', fontSize: 16 }}>{body}</p>
    </div>
  );
}

export function Grid({ children, min = 250 }: { children: ReactNode; min?: number }) {
  return <div className="grid" style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(${min}px, 100%), 1fr))`, gap: 20 }}>{children}</div>;
}

export function Faq({ title, items }: { title: string; items: [string, string][] }) {
  return (
    <section className="flex flex-col" style={{ maxWidth: 860, margin: '0 auto', padding: '72px 24px 0', gap: 14 }}>
      <H2 size={40} style={{ marginBottom: 12 }}>{title}</H2>
      {items.map(([q, a], i) => (
        <Reveal key={q} delay={i * 50}>
          <details className="nv-faq nv-card" style={{ borderRadius: 16, padding: '20px 24px' }}>
            <summary className="flex justify-between" style={{ fontWeight: 600, fontSize: 18, gap: 16 }} data-testid={`faq-${i}`}>
              {q}<span aria-hidden="true" className="nv-plus" style={{ color: 'var(--nv-teal)' }}>+</span>
            </summary>
            <p style={{ margin: '12px 0 0', color: 'var(--nv-body)' }}>{a}</p>
          </details>
        </Reveal>
      ))}
    </section>
  );
}

export function CtaBand({ title, sub }: { title: string; sub: string }) {
  return (
    <section style={{ background: 'linear-gradient(180deg, #f1e2d2 0%, #f8f5ef 100%)', marginTop: 56 }}>
      <Reveal className="nv-wrap flex flex-col items-center text-center" style={{ paddingTop: 'clamp(64px,10vw,96px)', paddingBottom: 'clamp(64px,10vw,96px)', gap: 18 }}>
        <h2 className="nv-display" style={{ margin: 0, fontSize: 'clamp(32px,5.4vw,48px)', lineHeight: 1.06, maxWidth: 780 }}>{title}</h2>
        <p style={{ margin: 0, color: 'var(--nv-body)', fontSize: 19, maxWidth: 600 }}>{sub}</p>
        <BookingTrigger className="nv-cta" style={{ marginTop: 8, padding: '19px 36px', fontSize: 19 }} testId="button-cta-book">Show me how it works</BookingTrigger>
      </Reveal>
    </section>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const [loc] = useLocation();
  useEffect(() => { if (!window.location.hash) window.scrollTo(0, 0); }, [loc]);
  return (
    <div className="min-h-[100dvh] flex flex-col" style={{ background: 'var(--nv-bg)' }}>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
