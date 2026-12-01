import { CtaBand, Faq, Grid, H2, PageIntro, Reveal, SimpleCard } from '@/components/site';

const STEPS = [
  ['Fetch', 'Every night', 'Nelvami logs into EPCOR, ATCO, ENMAX and your other portals, reads vendor invoices from your AP inbox, and picks up receipts your team snaps on their phones.'],
  ['Read', 'Seconds per bill', 'It pulls out the account, amount, due date, service dates and usage. No templates to build, no typing.'],
  ['Check', 'Against every past bill', 'Duplicates, spikes, missing bills, rate changes, reissued bills and tenant usage still in your name are flagged before anything moves.'],
  ['Code', 'To your chart of accounts', 'Each bill goes to the right property, unit and GL code, learned from how your team already codes.'],
  ['Post', 'After your yes', 'Approved bills post to your accounting system with the PDF attached. Routine bills can post on rules you set.'],
];

const KINDS = [
  ['Utility bills', 'Power, gas, water, waste, telecom. EPCOR, ATCO, ENMAX, Direct Energy, Telus and more.'],
  ['Vendor invoices', 'Plumbers, snow removal, cleaners, contractors. Straight from your AP inbox.'],
  ['Receipts', 'Credit card and petty cash receipts. Snap a photo and it is coded and filed.'],
  ['Recurring charges', 'Insurance, software, elevator contracts. Checked against what you agreed to pay.'],
];

export const FAQ: [string, string][] = [
  ['Do we have to change our accounting system?', 'No. Nelvami posts into Yardi, QuickBooks, Xero, Buildium, Rent Manager and others. Your books stay where they are.'],
  ['Does Nelvami pay the bills?', 'No. It gets bills ready and posts them. You keep paying the way you do today, so money never moves without you.'],
  ['What if a utility changes its website?', 'We watch every fetch. If a portal changes, we fix it, usually before the bill is due. You will see it in the morning message if anything is late.'],
  ['Who can approve bills?', 'You choose. Set who can approve, up to what amount, for which properties. Every approval is recorded.'],
  ['What if it gets something wrong?', 'Nothing posts without your approval or a rule you set. Correct it once in plain words and it learns for next time.'],
];

const Me = ({ children, d }: { children: string; d: number }) => (
  <Reveal delay={d} style={{ alignSelf: 'flex-end', maxWidth: '88%' }}>
    <span style={{ display: 'inline-block', background: 'var(--nv-ink)', color: 'var(--nv-bg)', padding: '11px 16px', borderRadius: '18px 18px 6px 18px' }}>{children}</span>
  </Reveal>
);

export default function HowItWorks() {
  return (
    <>
      <PageIntro tag="How it works" title="From portal login to posted bill, without you." sub="Nelvami does the whole job overnight. You only see the few bills that need a person, and you can ask about any of them in plain words." />

      <section className="relative flex flex-col" style={{ maxWidth: 980, margin: '0 auto', padding: '24px 24px 40px', gap: 16 }}>
        <div aria-hidden="true" className="absolute" style={{ left: 'calc(24px + clamp(20px,4vw,26px) - 1px)', top: 60, bottom: 80, width: 2, background: 'var(--nv-line)' }} />
        {STEPS.map(([t, when, d], k) => (
          <Reveal key={t} delay={k * 70} className="relative flex items-start" style={{ gap: 'clamp(14px,3vw,22px)' }}>
            <div className="nv-display flex items-center justify-center" style={{ flex: 'none', width: 'clamp(40px,8vw,52px)', height: 'clamp(40px,8vw,52px)', borderRadius: '50%', background: 'var(--nv-ink)', color: 'var(--nv-bg)', fontSize: 20, letterSpacing: 0 }}>{k + 1}</div>
            <div className="nv-card nv-lift flex-1 flex flex-col" style={{ borderRadius: 18, padding: 'clamp(18px,3vw,22px) clamp(18px,3vw,26px)', gap: 6, minWidth: 0 }}>
              <div className="flex flex-wrap items-baseline" style={{ gap: 10 }}>
                <h3 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>{t}</h3>
                <span style={{ fontSize: 14, color: 'var(--nv-teal)', fontWeight: 600 }}>{when}</span>
              </div>
              <p style={{ margin: 0, color: 'var(--nv-body)' }}>{d}</p>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="nv-wrap flex flex-col" style={{ paddingTop: 72, gap: 32 }}>
        <Reveal style={{ maxWidth: 680 }}>
          <H2 style={{ marginBottom: 10 }}>Every kind of bill you pay.</H2>
          <p style={{ margin: 0, color: 'var(--nv-body)', fontSize: 19 }}>One place for all of it, so nothing lives in someone's inbox.</p>
        </Reveal>
        <Grid>{KINDS.map(([t, d], k) => <Reveal key={t} delay={k * 80}><SimpleCard title={t} body={d} size={20} /></Reveal>)}</Grid>
      </section>

      <section className="nv-wrap flex flex-wrap items-center" style={{ paddingTop: 88, gap: 48 }}>
        <Reveal className="flex flex-col" style={{ flex: '1 1 360px', gap: 14 }}>
          <H2>Your morning, start to finish.</H2>
          <p style={{ margin: 0, color: 'var(--nv-body)', fontSize: 19 }}>Open Nelvami, read one message, approve what it asks about. Then get on with your day.</p>
        </Reveal>
        <div className="nv-card flex flex-col" style={{ flex: '1 1 min(480px,100%)', borderRadius: 24, padding: 'clamp(18px,4vw,26px)', boxShadow: '0 10px 40px rgba(28,35,38,0.08)', gap: 14 }}>
          <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--nv-mute)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Example conversation</span>
          <Me d={0}>Morning. What needs me?</Me>
          <Reveal delay={250}><p style={{ margin: 0 }}>Overnight I fetched 46 utility bills and 12 invoices. 55 are posted to Yardi. Three need you: an ATCO bill up 138%, a plumbing invoice sent twice, and a unit where the tenant's power is still in your name.</p></Reveal>
          <Me d={500}>Show me the plumbing one.</Me>
          <Reveal delay={750}><p style={{ margin: 0 }}>Northside Plumbing sent invoice 20431 again. You paid it on Nov 10 by EFT. I suggest rejecting this copy. Should I let them know?</p></Reveal>
          <Reveal delay={950} className="flex flex-wrap" style={{ gap: 8 }}>
            <span style={{ background: 'var(--nv-teal)', color: '#fffdf9', borderRadius: 999, padding: '8px 16px', fontSize: 15, fontWeight: 600 }}>Reject and tell them</span>
            <span style={{ border: '1px solid var(--nv-line)', borderRadius: 999, padding: '8px 16px', fontSize: 15 }}>Show both invoices</span>
          </Reveal>
        </div>
      </section>

      <section className="nv-wrap flex flex-col" style={{ paddingTop: 88, gap: 32 }}>
        <Reveal style={{ maxWidth: 680 }}>
          <H2 style={{ marginBottom: 10 }}>Getting started takes one call.</H2>
          <p style={{ margin: 0, color: 'var(--nv-body)', fontSize: 19 }}>We do the setup. Your team keeps working the way it does today.</p>
        </Reveal>
        <Grid>
          <Reveal><SimpleCard tag="You" tagColor="var(--nv-rust)" title="A 30-minute setup call" body="Walk us through your properties and add portal logins to a secure vault." /></Reveal>
          <Reveal delay={90}><SimpleCard tag="Us" tagColor="var(--nv-teal)" title="We connect everything" body="Accounts, properties, units, GL codes and your accounting system. We load past bills so checks work from day one." /></Reveal>
          <Reveal delay={180}><SimpleCard tag="Together" tagColor="var(--nv-teal)" title="A first month side by side" body="You approve everything at first. As you trust it, turn on rules for routine bills." /></Reveal>
        </Grid>
      </section>

      <Faq title="Questions people ask" items={FAQ} />
      <CtaBand title="See your own bills handled in 15 minutes." sub="On a short call we show Nelvami working on bills like yours and answer every question. Nothing to prepare." />
    </>
  );
}
