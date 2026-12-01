import { Link } from 'wouter';

export default function NotFound() {
  return (
    <section className="flex flex-col items-center justify-center text-center" style={{ padding: '96px 24px 120px', gap: 18 }}>
      <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--nv-rust)', background: 'var(--nv-peach)', padding: '6px 14px', borderRadius: 999 }}>Page not found</span>
      <h1 className="nv-display" style={{ margin: 0, fontSize: 'clamp(34px,6vw,52px)', lineHeight: 1.05 }}>This page is not on file.</h1>
      <p style={{ margin: 0, color: 'var(--nv-body)', fontSize: 18 }}>The link may be old. Everything else is right where you left it.</p>
      <Link href="/" className="nv-pill-dark" style={{ padding: '13px 22px', marginTop: 6 }} data-testid="link-404-home">Back to the home page</Link>
    </section>
  );
}
