import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import * as Dialog from '@radix-ui/react-dialog';

// Booking runs on TidyCal. The pop-up keeps the site's own modal and shows TidyCal's inline embed inside it.
export const TIDYCAL_PATH = 'ezaz/15-minute-meeting';
export const TIDYCAL_URL = `https://tidycal.com/${TIDYCAL_PATH}`;
const TIDYCAL_SCRIPT = 'https://asset-tidycal.b-cdn.net/js/embed.js';

type Ctx = { open: () => void };
const BookingCtx = createContext<Ctx | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [session, setSession] = useState(0);
  const returnTo = useRef<HTMLElement | null>(null);
  return (
    <BookingCtx.Provider value={{ open: () => { returnTo.current = document.activeElement as HTMLElement | null; setSession((s) => s + 1); setOpen(true); } }}>
      {children}
      <Dialog.Root open={isOpen} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="nv-bk-overlay" />
          <Dialog.Content className="nv-bk-content nv-bk-wide" aria-describedby="nv-bk-desc" data-testid="dialog-booking"
            onCloseAutoFocus={(e) => {
              e.preventDefault();
              const el = returnTo.current;
              const target = el && el.isConnected ? el : document.querySelector<HTMLElement>('[data-testid="button-menu"]');
              if (target && target.offsetParent !== null) target.focus();
              else document.body.focus();
            }}>
            {isOpen && <BookingBody key={session} />}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </BookingCtx.Provider>
  );
}

export function BookingTrigger({ children, className, style, testId, onActivate }: { children: ReactNode; className?: string; style?: CSSProperties; testId?: string; onActivate?: () => void }) {
  const ctx = useContext(BookingCtx);
  return (
    <button type="button" className={className} style={{ cursor: 'pointer', border: 'none', font: 'inherit', ...style }} data-testid={testId}
      onClick={() => { onActivate?.(); ctx?.open(); }}>
      {children}
    </button>
  );
}

// Renders TidyCal's inline embed. A fresh script tag is added on every mount so TidyCal
// finds the new embed element each time the pop-up opens.
export function TidyCalEmbed({ minHeight = 560 }: { minHeight?: number }) {
  const boxRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const script = document.createElement('script');
    script.src = TIDYCAL_SCRIPT;
    script.async = true;
    box.appendChild(script);
    return () => { script.remove(); };
  }, []);
  return (
    <div ref={boxRef} style={{ minHeight }}>
      <div className="tidycal-embed" data-path={TIDYCAL_PATH} />
      <noscript><a href={TIDYCAL_URL}>Book a 15-minute call on TidyCal</a></noscript>
    </div>
  );
}

function BookingBody() {
  return (
    <>
      <Dialog.Close className="nv-bk-close" aria-label="Close" data-testid="button-close-booking">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </Dialog.Close>
      <Dialog.Title className="nv-display" style={{ margin: '4px 48px 0', fontSize: 'clamp(22px,3.2vw,30px)', lineHeight: 1.1, letterSpacing: '-0.03em', textAlign: 'center' }}>
        See your own bills handled in 15 minutes.
      </Dialog.Title>
      <Dialog.Description id="nv-bk-desc" style={{ margin: '6px auto 14px', color: 'var(--nv-body)', fontSize: 15, textAlign: 'center', maxWidth: 520 }}>
        Pick a time. Ezaz shows you Nelvami on bills like yours. Nothing to prepare.
      </Dialog.Description>
      <div className="nv-bk-box" style={{ padding: 0, overflow: 'hidden' }}>
        <TidyCalEmbed minHeight={600} />
      </div>
    </>
  );
}
