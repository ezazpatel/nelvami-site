import { BookingTrigger } from '@/components/booking';
import { useState } from 'react';
import { Link } from 'wouter';
import { Check, Cross, Grid, H2, Reveal } from '@/components/site';
import { FilmEmbed } from '@/components/film-embed';

const QS = [
  { q: 'What needs me today?', a: 'Overnight I fetched 46 utility bills and 12 invoices. 55 matched your rules and are posted to Yardi. Three need a quick yes from you, starting with an ATCO bill at Riverside that is up 138%.', src: '58 bills · Nov 23', meta: 'Takes about 2 minutes' },
  { q: 'Do we have every EPCOR bill?', a: 'Yes. All 212 accounts have their November bill. The last one came in at 6:02 this morning, and every one is coded to its property and unit.', src: '212 EPCOR accounts', meta: 'Nothing missing' },
  { q: 'Why is the ATCO bill so high?', a: 'Riverside Building B used 1,612 GJ of gas this month against a normal 662 GJ, with similar weather. That is up 138% and usually points to a stuck boiler valve or a leak. I would send maintenance before the next cycle.', src: 'ATCO Gas · Oct 15 to Nov 14', meta: 'Compared with the last 6 bills' },
  { q: 'When did we last pay the plumber?', a: 'Northside Plumbing was last paid C$1,146.60 on Nov 10 for a hot water valve at Riverside Flats, Unit 304. They have since sent the same invoice again, so I held that copy as a duplicate.', src: 'INV-20431 · Audit trail', meta: 'Answered from 2 records' },
];

const BILLS = [
  { vendor: 'ATCO Gas', where: 'Riverside Flats · Building B boiler', amount: 'C$4,812.36', flag: 'Up 138% on normal', why: 'Gas use jumped while the weather did not. That usually means a stuck boiler valve or a leak.', tip: 'approve it, and send maintenance to check the boiler this week.', ok: 'Approved and posted to Yardi. Maintenance ticket drafted for Building B.', no: 'Rejected. Held for review with ATCO.' },
  { vendor: 'Northside Plumbing', where: 'Riverside Flats · Unit 304', amount: 'C$1,146.60', flag: 'Already paid Nov 10', why: 'Same invoice number as one paid by EFT two weeks ago. It looks like they sent it twice.', tip: 'reject it as a duplicate. I will let the vendor know.', ok: 'Approved. Note: this one was already paid once.', no: 'Rejected as a duplicate. C$1,146.60 saved. Vendor notified.' },
  { vendor: 'EPCOR', where: 'Millcreek · Unit 1207', amount: 'C$86.42', flag: 'Tenant moved in Oct 1', why: 'This unit is leased, but the power is still in your name. You have paid C$170.53 that the tenant owes.', tip: 'approve it, and I will draft the transfer and the recharge to the tenant.', ok: 'Approved. Transfer to tenant and C$170.53 recharge drafted.', no: 'Rejected. Flagged for the leasing team.' },
  { vendor: 'ENMAX', where: 'Bow Crossing · Common areas', amount: 'C$2,876.10', flag: 'Corrected bill', why: 'ENMAX reissued last month with a lower amount. The old bill for C$3,140.55 is already voided.', tip: 'approve the corrected bill. You save C$264.45.', ok: 'Approved the corrected bill and posted to Yardi. C$264.45 saved.', no: 'Rejected. Kept the old bill on hold.' },
];

const Arrow = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

function AskDemo() {
  const [i, setI] = useState(0);
  const cur = QS[i];
  return (
    <section id="ask" className="flex flex-col items-center text-center" style={{ maxWidth: 900, margin: '0 auto', padding: '88px 24px 32px', gap: 22, scrollMarginTop: 12 }}>
      <Reveal className="flex flex-col items-center" style={{ gap: 22 }}>
        <h2 className="nv-display" style={{ margin: 0, fontSize: 'clamp(40px,7vw,64px)', lineHeight: 1.02, letterSpacing: '-0.04em' }}>Your bills, handled. You just say yes.</h2>
        <p style={{ margin: 0, fontSize: 'clamp(17px,2vw,20px)', color: 'var(--nv-body)', maxWidth: 660, textWrap: 'balance' }}>Every utility bill and invoice fetched, checked, coded and posted for you. No more portal logins, spreadsheets or late fees. Tap a question to see how it answers.</p>
      </Reveal>
      <div className="w-full flex flex-col items-end" style={{ maxWidth: 720, marginTop: 10, gap: 6 }}>
        <span key={'q' + i} className="nv-rise" style={{ background: 'var(--nv-ink)', color: 'var(--nv-bg)', padding: '12px 18px', borderRadius: '20px 20px 6px 20px', fontSize: 17, textAlign: 'left' }} data-testid="text-question">{cur.q}</span>
      </div>
      <div key={'a' + i} className="nv-card nv-rise w-full text-left flex flex-col" style={{ maxWidth: 720, borderRadius: 20, padding: '22px 24px', gap: 12, animationDelay: '120ms', boxShadow: '0 10px 30px rgba(28,35,38,0.05)' }}>
        <div className="flex items-center justify-between flex-wrap" style={{ gap: 10, fontSize: 13, fontWeight: 600, color: 'var(--nv-mute)' }}>
          <span className="flex items-center" style={{ gap: 10 }}>
            <svg width="18" height="18" viewBox="-100 -100 200 200" aria-hidden="true"><circle r="84" fill="#c2643c" /></svg>
            Nelvami
          </span>
          <span style={{ fontWeight: 500, fontSize: 12, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Sample answer</span>
        </div>
        <p style={{ margin: 0, fontSize: 18 }} data-testid="text-answer">{cur.a}</p>
        <div className="flex flex-wrap items-center" style={{ gap: 8, fontSize: 14, color: 'var(--nv-mute)' }}>
          <span style={{ background: 'var(--nv-mint)', color: 'var(--nv-teal)', padding: '4px 10px', borderRadius: 8, fontWeight: 500 }}>{cur.src}</span>
          <span>{cur.meta}</span>
        </div>
      </div>
      <div className="flex flex-wrap justify-center" style={{ gap: 8, maxWidth: 760 }}>
        {QS.map((x, k) => (
          <button key={x.q} type="button" onClick={() => setI(k)} data-testid={`button-question-${k}`} aria-pressed={k === i}
            style={{ border: `1px solid ${k === i ? 'var(--nv-ink)' : 'var(--nv-line)'}`, background: k === i ? 'var(--nv-ink)' : 'var(--nv-card)', color: k === i ? 'var(--nv-bg)' : 'var(--nv-ink)', borderRadius: 999, padding: '9px 16px', fontSize: 15, cursor: 'pointer', transition: 'background .2s, color .2s, border-color .2s' }}>
            {x.q}
          </button>
        ))}
      </div>
      <p style={{ margin: 0, fontSize: 14, color: 'var(--nv-mute)' }}>Ask in plain words. Every answer comes with the bill behind it.</p>
    </section>
  );
}

function Review() {
  const [s, setS] = useState({ r: 0, ok: 0, no: 0, sk: 0, last: '' });
  const n = BILLS.length;
  const done = s.r >= n;
  const b = BILLS[Math.min(s.r, n - 1)];
  const go = (kind: 'ok' | 'no' | 'sk') => {
    const msg = kind === 'ok' ? b.ok : kind === 'no' ? b.no : 'Skipped. ' + b.vendor + ' will come back tomorrow.';
    setS({ r: s.r + 1, ok: s.ok + (kind === 'ok' ? 1 : 0), no: s.no + (kind === 'no' ? 1 : 0), sk: s.sk + (kind === 'sk' ? 1 : 0), last: msg });
  };
  const pct = ((done ? n : s.r + 1) / n) * 100;
  const btn = { padding: 13, borderRadius: 14, border: '1px solid var(--nv-line)', background: 'var(--nv-card)', fontWeight: 600, cursor: 'pointer' } as const;
  return (
    <section className="nv-wrap flex flex-wrap items-center" style={{ paddingTop: 56, paddingBottom: 56, gap: 48 }}>
      <Reveal className="flex flex-col" style={{ flex: '1 1 360px', gap: 14 }}>
        <H2 size={40} style={{ lineHeight: 1.1 }}>A whole month of AP, reviewed over coffee.</H2>
        <p style={{ margin: 0, color: 'var(--nv-body)', fontSize: 18 }}>Of hundreds of bills, only a handful need a person. Each one tells you why it is here and what to do. Decide, and the next one appears.</p>
        <p style={{ margin: 0, fontSize: 16, fontWeight: 600, color: 'var(--nv-rust)' }}>Try it: approve, skip or reject these four.</p>
      </Reveal>
      <Reveal delay={120} className="nv-card flex flex-col" style={{ flex: '1 1 min(440px, 100%)', borderRadius: 22, padding: 'clamp(18px,4vw,26px)', boxShadow: '0 10px 40px rgba(28,35,38,0.08)', gap: 16, minHeight: 430 }}>
        <div className="flex justify-between flex-wrap" style={{ gap: 10, fontSize: 13, color: 'var(--nv-mute)' }}>
          <span>212 bills in · 208 posted automatically</span><span data-testid="text-review-count">{done ? `${n} of ${n}` : `${s.r + 1} of ${n}`}</span>
        </div>
        <div style={{ height: 4, background: '#ece6da', borderRadius: 4, overflow: 'hidden' }}>
          <div style={{ width: '100%', height: '100%', background: 'var(--nv-teal)', transform: `scaleX(${pct / 100})`, transformOrigin: 'left', transition: 'transform .4s cubic-bezier(.2,.7,.3,1)' }} />
        </div>
        {s.last && <div key={s.last + s.r} role="status" className="nv-rise" style={{ background: 'var(--nv-mint)', color: 'var(--nv-teal-d)', borderRadius: 12, padding: '10px 14px', fontSize: 14, fontWeight: 500 }} data-testid="status-review">{s.last}</div>}
        {!done ? (
          <div key={s.r} className="nv-rise flex flex-col" style={{ gap: 16 }}>
            <div className="flex flex-wrap justify-between" style={{ gap: 10 }}>
              <div>
                <div style={{ fontSize: 22, fontWeight: 600 }}>{b.vendor}</div>
                <div style={{ fontSize: 14, color: 'var(--nv-mute)' }}>{b.where}</div>
              </div>
              <div className="nv-display" style={{ fontSize: 28, letterSpacing: '-0.01em' }}>{b.amount}</div>
            </div>
            <div style={{ background: '#fbece6', borderRadius: 12, padding: '14px 16px', fontSize: 15, color: '#7a3519' }}>
              <strong style={{ display: 'block', marginBottom: 2 }}>{b.flag}</strong>{b.why}
            </div>
            <p style={{ margin: 0, fontSize: 15, color: 'var(--nv-ink2)' }}><strong>Suggestion:</strong> {b.tip}</p>
            <div className="grid" style={{ gridTemplateColumns: '1fr 1fr 1.6fr', gap: 8 }}>
              <button type="button" onClick={() => go('no')} style={{ ...btn, color: 'var(--nv-red)' }} data-testid="button-reject">Reject</button>
              <button type="button" onClick={() => go('sk')} style={{ ...btn, color: 'var(--nv-ink)' }} data-testid="button-skip">Skip</button>
              <button type="button" onClick={() => go('ok')} style={{ ...btn, border: 0, background: 'var(--nv-teal)', color: '#fffdf9' }} data-testid="button-approve">Approve</button>
            </div>
          </div>
        ) : (
          <div className="nv-rise flex-1 flex flex-col items-center justify-center text-center" style={{ gap: 10, padding: '20px 0' }}>
            <div className="flex items-center justify-center" style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--nv-mint)', color: 'var(--nv-teal)' }}>
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
            </div>
            <div className="nv-display" style={{ fontSize: 28, letterSpacing: '-0.02em' }}>All caught up.</div>
            <p style={{ margin: 0, color: 'var(--nv-body)', maxWidth: 340 }} data-testid="text-review-summary">212 bills handled. You approved {s.ok}, rejected {s.no} and skipped {s.sk}. That was your whole month of AP.</p>
            <button type="button" onClick={() => setS({ r: 0, ok: 0, no: 0, sk: 0, last: '' })} style={{ marginTop: 4, padding: '11px 20px', borderRadius: 999, border: '1px solid var(--nv-line)', background: 'var(--nv-card)', fontWeight: 600, cursor: 'pointer', color: 'var(--nv-ink)' }} data-testid="button-review-reset">Try again</button>
          </div>
        )}
      </Reveal>
    </section>
  );
}

const NOW = ['Log into a dozen utility portals, one account at a time.', 'Download, rename and file hundreds of PDFs.', 'Key every bill into Yardi or QuickBooks by hand.', 'Notice a missing bill when the late fee arrives.', 'Dig through email when an owner asks a question.'];
const WITH = ['Every bill is already in, the morning it is issued.', 'Coded to the right property and unit, and checked.', 'Posted to your system the moment you approve.', 'Spikes, duplicates and missing bills flagged first.', 'Any question answered in seconds, with the bill attached.'];
const STEPS = [
  { tag: 'You · 30 minutes', you: true, t: 'One setup call', b: 'Tell us your properties and add your portal logins to a secure vault. That is everything we need from you.' },
  { tag: 'Us · done for you', you: false, t: 'We set it all up', b: 'We connect every account, map it to your properties and units, link your accounting system and load your past bills.' },
  { tag: 'Nelvami · every night', you: false, t: 'It runs itself', b: 'Bills are fetched, checked and coded overnight. Routine ones post on rules you set. Only the odd ones wait for you.' },
  { tag: 'You · a few taps', you: true, t: 'Say yes', b: 'Approve the flagged bills one at a time with a short note. Ask anything whenever you like. That is the job now.' },
];
const MONEY = [['C$9,479', 'One bill listed twice in the payables sheet for six months.'], ['C$9,970', 'Four bills identical to the month before, to the cent.'], ['C$338.61', 'A credit left behind on a closed account, never claimed.']];
const SYS = ['Yardi Voyager', 'QuickBooks', 'Xero', 'Buildium', 'Rent Manager', 'Condo Manager'];
const UTIL = ['EPCOR', 'ATCO', 'ENMAX', 'Direct Energy', 'Telus', 'and more'];

export default function Home() {
  return (
    <>
      <section id="top" className="relative flex flex-col items-center justify-center text-center" style={{ boxSizing: 'border-box', minHeight: 'min(820px, calc(100svh - 86px))', padding: '24px 24px 140px', gap: 28 }}>
        <p className="nv-rise" style={{ margin: 0, fontSize: 14, fontWeight: 600, letterSpacing: '0.08em', color: 'var(--nv-teal)' }}>Built for Property Managers</p>
        <h1 className="nv-display nv-rise" style={{ margin: 0, maxWidth: 'min(100%, 1080px)', fontSize: 'clamp(48px, calc(30px + 5vw), 96px)', lineHeight: 1.02, letterSpacing: '-0.045em', textWrap: 'balance', color: 'var(--nv-ink2)' }}>One chat for your entire Accounts Payable</h1>
        <div className="nv-rise w-full flex items-center text-left" style={{ maxWidth: 760, background: 'var(--nv-card)', border: '1px solid var(--nv-line)', borderRadius: 34, boxShadow: '0 14px 50px rgba(28,35,38,0.10)', padding: '10px 10px 10px 22px', gap: 12, animationDelay: '120ms' }}>
          <span className="nv-caret" aria-hidden="true" style={{ width: 2, height: 26, flex: 'none', borderRadius: 1, background: 'var(--nv-teal)' }} />
          <span style={{ flex: 1, minWidth: 0, fontSize: 'clamp(16px,2.4vw,20px)', color: 'var(--nv-mute)', padding: '14px 0' }}>Ask about any bill, vendor or unit</span>
          <span aria-hidden="true" className="flex items-center justify-center" style={{ width: 54, height: 54, flex: 'none', borderRadius: '50%', background: 'var(--nv-teal)', color: '#fffdf9' }}>
            <Arrow />
          </span>
        </div>
        <a href="#ask" aria-label="Scroll down" className="absolute flex items-center justify-center" data-testid="link-scroll-down"
          style={{ left: '50%', bottom: 56, marginLeft: -26, width: 52, height: 52, color: 'var(--nv-ink)', textDecoration: 'none' }}>
          <svg className="nv-bounce" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
        </a>
      </section>

      <FilmEmbed />

      <AskDemo />

      <section className="nv-wrap flex flex-col" style={{ paddingTop: 88, paddingBottom: 40, gap: 36 }}>
        <Reveal style={{ maxWidth: 720 }}>
          <H2 style={{ marginBottom: 12 }}>Picture your month without the bill chase.</H2>
          <p style={{ margin: 0, color: 'var(--nv-body)', fontSize: 19 }}>Same properties, same accounting system, same team. Just none of the busywork.</p>
        </Reveal>
        <div className="flex flex-wrap" style={{ gap: 20 }}>
          <Reveal className="flex flex-col" style={{ flex: '1 1 min(420px,100%)', background: 'var(--nv-sand)', borderRadius: 22, padding: 30, gap: 14 }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--nv-mute)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Your month now</span>
            <ul className="flex flex-col" style={{ margin: 0, padding: 0, listStyle: 'none', gap: 12, color: 'var(--nv-body)' }}>
              {NOW.map((x) => <li key={x} className="flex" style={{ gap: 12 }}><Cross />{x}</li>)}
            </ul>
          </Reveal>
          <Reveal delay={120} className="flex flex-col" style={{ flex: '1 1 min(420px,100%)', background: 'var(--nv-card)', border: '2px solid var(--nv-teal)', borderRadius: 22, padding: 30, gap: 14 }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--nv-teal)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Your month with Nelvami</span>
            <ul className="flex flex-col" style={{ margin: 0, padding: 0, listStyle: 'none', gap: 12 }}>
              {WITH.map((x) => <li key={x} className="flex" style={{ gap: 12 }}><Check />{x}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      <section id="easy" className="nv-wrap flex flex-col" style={{ paddingTop: 72, paddingBottom: 40, gap: 36 }}>
        <Reveal style={{ maxWidth: 720 }}>
          <H2 style={{ marginBottom: 12 }}>Your part takes one call. We do the rest.</H2>
          <p style={{ margin: 0, color: 'var(--nv-body)', fontSize: 19 }}>No software to learn, no data to clean up, no change to how your team works.</p>
        </Reveal>
        <Grid>
          {STEPS.map((s, k) => (
            <Reveal key={s.t} delay={k * 90}>
              <div className="nv-card nv-lift flex flex-col h-full" style={{ padding: 28, gap: 10 }}>
                <span style={{ alignSelf: 'flex-start', fontSize: 13, fontWeight: 600, color: s.you ? 'var(--nv-rust)' : 'var(--nv-teal)', background: s.you ? 'var(--nv-peach)' : 'var(--nv-mint)', padding: '4px 10px', borderRadius: 999 }}>{s.tag}</span>
                <h3 style={{ margin: 0, fontSize: 22, fontWeight: 600 }}>{s.t}</h3>
                <p style={{ margin: 0, color: 'var(--nv-body)' }}>{s.b}</p>
              </div>
            </Reveal>
          ))}
        </Grid>
      </section>

      <Review />

      <section id="money" style={{ background: 'var(--nv-ink)', color: 'var(--nv-bg)', marginTop: 56 }}>
        <div className="nv-wrap flex flex-col" style={{ paddingTop: 88, paddingBottom: 88, gap: 36 }}>
          <Reveal style={{ maxWidth: 760 }}>
            <H2 style={{ marginBottom: 12 }}>And it finds money you did not know you were losing.</H2>
            <p style={{ margin: 0, color: '#c9cfcf', fontSize: 18 }}>One pass over a real 75-account Edmonton portfolio, February to November 2026:</p>
          </Reveal>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px,100%), 1fr))', gap: 20 }}>
            {MONEY.map(([v, d], k) => (
              <Reveal key={v} delay={k * 120} style={{ borderTop: '2px solid #d9a441', paddingTop: 18 }}>
                <div className="nv-display" style={{ fontSize: 40, color: 'var(--nv-gold)', letterSpacing: '-0.02em' }}>{v}</div>
                <p style={{ margin: '6px 0 0', color: '#c9cfcf' }}>{d}</p>
              </Reveal>
            ))}
          </div>
          <p style={{ margin: 0, color: '#9aa3a4', fontSize: 14 }}>Also flagged automatically: tenant usage left in the owner's name, reissued bills, rate changes, late fees and bills that never arrived.</p>
        </div>
      </section>

      <section id="demo" style={{ background: 'linear-gradient(180deg, #f1e2d2 0%, #f8f5ef 100%)' }}>
        <Reveal className="nv-wrap flex flex-col items-center text-center" style={{ paddingTop: 'clamp(72px,11vw,104px)', paddingBottom: 'clamp(72px,11vw,104px)', gap: 20 }}>
          <h2 className="nv-display" style={{ margin: 0, fontSize: 'clamp(36px,6vw,56px)', lineHeight: 1.04, letterSpacing: '-0.035em', maxWidth: 820 }}>See your own bills handled in 15 minutes.</h2>
          <p style={{ margin: 0, color: 'var(--nv-body)', fontSize: 19, maxWidth: 620 }}>On a short call we show Nelvami working on bills like yours, answer your questions, and tell you exactly what setup takes. Nothing to prepare.</p>
          <div className="flex flex-wrap justify-center" style={{ gap: '10px 22px', color: 'var(--nv-ink2)', fontSize: 16 }}>
            {['We do the whole setup', 'Keep your accounting system', 'Nothing to install'].map((x) => <span key={x} className="flex" style={{ gap: 6 }}><Check />{x}</span>)}
          </div>
          <BookingTrigger className="nv-cta" style={{ marginTop: 8, padding: '19px 36px', fontSize: 19 }} testId="button-demo-book">Show me how it works</BookingTrigger>
        </Reveal>
      </section>

      <section id="trust" className="nv-wrap flex flex-col" style={{ paddingTop: 72, paddingBottom: 72, gap: 36 }}>
        <Reveal className="flex flex-col" style={{ gap: 14 }}>
          <h2 className="nv-display" style={{ margin: 0, fontSize: 28, letterSpacing: '-0.02em' }}>Keep the system you have. Nothing to switch.</h2>
          <div className="flex flex-wrap" style={{ gap: 10 }}>
            {SYS.map((x) => <span key={x} style={{ border: '1px solid var(--nv-line)', background: 'var(--nv-card)', borderRadius: 999, padding: '8px 16px', fontSize: 15 }}>{x}</span>)}
            {UTIL.map((x) => <span key={x} style={{ background: 'var(--nv-sand)', borderRadius: 999, padding: '8px 16px', fontSize: 15 }}>{x}</span>)}
          </div>
        </Reveal>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px,100%), 1fr))', gap: 28 }}>
          {[['Your data stays in Canada', 'Encrypted at rest and in transit, hosted in Canada.'], ['Passwords nobody can see', 'Portal logins live in an encrypted vault, with two-factor sign-in for every user.'], ['Nothing moves without you', 'Bills post only after your approval or a rule you set, and every step is on record.']].map(([t, d], k) => (
            <Reveal key={t} delay={k * 90}>
              <h3 style={{ margin: '0 0 6px', fontSize: 18, fontWeight: 600 }}>{t}</h3>
              <p style={{ margin: 0, color: 'var(--nv-body)', fontSize: 16 }}>{d}</p>
            </Reveal>
          ))}
        </div>
        <Link href="/security" style={{ fontSize: 15, fontWeight: 600 }} data-testid="link-trust-security">How we keep your data safe</Link>
      </section>
    </>
  );
}
