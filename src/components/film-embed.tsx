import { useEffect, useRef, useState } from 'react';
// The supplied films live in /public/film/ as standalone HTML files (padding already removed).
const FILM_SRC = '/film/story.html';
const VERTICAL_FILM_SRC = '/film/story-vertical.html';
// Set to true once both film files are in /public/film/. Until then the text card below is shown.
const FILM_READY = false;

function useMediaQuery(media: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const query = window.matchMedia(media);
    setMatches(query.matches);
    const update = () => setMatches(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, [media]);
  return matches;
}

export function FilmEmbed() {
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const phone = useMediaQuery('(max-width: 767px), (max-height: 500px) and (pointer: coarse)');
  const boxRef = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [optIn, setOptIn] = useState(false);
  const showFilm = FILM_READY && (!reduced || optIn);

  useEffect(() => {
    const element = boxRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setNear(true);
    }, { rootMargin: '400px 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-labelledby="film-title" className="nv-wrap" style={{ paddingTop: 8, paddingBottom: 24 }}>
      <div className="flex flex-col items-center" style={{ gap: 16 }}>
        <h2 id="film-title" className="w-full" style={{ maxWidth: 980, margin: 0, fontSize: 13, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--nv-mute)' }}>
          How it works <span style={{ color: 'var(--nv-line)', margin: '0 6px' }}>/</span> No sound
        </h2>
        <div ref={boxRef} className="w-full" data-testid="film-embed"
          style={{ maxWidth: 980, containerType: 'inline-size' }}>
          {showFilm ? (
            <div style={{ height: phone ? 'calc(177.77778cqw + 60px)' : 'calc(56.25cqw + 60px)' }}>
              {near && (
                <iframe
                  key={phone ? 'vertical' : 'horizontal'}
                  src={phone ? VERTICAL_FILM_SRC : FILM_SRC}
                  title="Animation: how Nelvami handles your accounts payable"
                  sandbox="allow-scripts"
                  loading="lazy"
                  style={{ display: 'block', width: '100%', height: '100%', border: 0 }}
                />
              )}
            </div>
          ) : (
            <div style={{ padding: 'clamp(18px,4vw,44px)', borderRadius: 22, background: 'var(--nv-sand)' }}>
              <p style={{ marginTop: 0 }}>Nelvami collects, reads and checks your bills, follows your coding rules, and lets you review and approve them in one chat.</p>
              {FILM_READY && <button type="button" onClick={() => setOptIn(true)} data-testid="button-film-play"
                style={{ border: 0, background: 'var(--nv-ink)', color: 'var(--nv-bg)', borderRadius: 999, padding: '10px 18px', cursor: 'pointer' }}>
                Play the animation
              </button>}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
