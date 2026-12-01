import { CtaBand, Grid, H2, Logo, PageIntro, Reveal, SimpleCard } from '@/components/site';

export default function About() {
  return (
    <>
      <PageIntro tag="About" title="Built in Canada for Canadian property managers." sub="Property managers should spend their time on owners, tenants and buildings. Not on utility portals." />
      <section className="nv-wrap flex flex-wrap items-start" style={{ gap: 48 }}>
        <Reveal className="relative flex flex-col items-center justify-center overflow-hidden" style={{ flex: '0 1 360px', width: '100%', aspectRatio: '4 / 5', background: 'var(--nv-sand)', borderRadius: 26, gap: 14 }}>
          <div aria-hidden="true" className="absolute" style={{ inset: 'auto -30% -30% auto', width: '90%', aspectRatio: '1', borderRadius: '50%', background: 'radial-gradient(circle, rgba(217,164,65,0.35), rgba(194,100,60,0) 70%)' }} />
          <div className="nv-display flex items-center justify-center" style={{ width: 120, height: 120, borderRadius: '50%', background: 'var(--nv-card)', border: '1px solid var(--nv-line)', fontSize: 48, color: 'var(--nv-rust)' }}>E</div>
          <div className="flex items-center" style={{ gap: 8, fontSize: 15, color: 'var(--nv-mute)' }}><Logo size={18} />Ezaz · Edmonton</div>
        </Reveal>
        <Reveal delay={120} className="flex flex-col" style={{ flex: '1 1 min(480px,100%)', gap: 18, fontSize: 'clamp(17px,2vw,19px)', color: 'var(--nv-ink2)' }}>
          <H2 size={40} style={{ lineHeight: 1.1, color: 'var(--nv-ink)' }}>Why I started Nelvami</H2>
          <p style={{ margin: 0 }}>I am Ezaz. I started by helping a local property manager with one job nobody wanted: logging into EPCOR every month for 75 accounts, downloading each bill and putting it in a spreadsheet.</p>
          <p style={{ margin: 0 }}>I automated it. Then I looked at the bills properly and found thousands of dollars that had slipped through: a bill listed twice for six months, credits left on closed accounts, power still billed to the owner after tenants moved in.</p>
          <p style={{ margin: 0 }}>Nobody had done anything wrong. There was just too much paper and not enough time. So I built Nelvami to do the whole job, and to let you ask about any bill the way you would ask a colleague.</p>
          <p style={{ margin: 0, fontWeight: 600, color: 'var(--nv-ink)' }}>Ezaz, founder</p>
        </Reveal>
      </section>
      <section className="nv-wrap flex flex-col" style={{ paddingTop: 88, gap: 32 }}>
        <H2>What we believe</H2>
        <Grid>
          <Reveal><SimpleCard title="Software should do the work" body="Not hand you more screens to manage. If a person has to do it, it should take one tap." /></Reveal>
          <Reveal delay={90}><SimpleCard title="Plain words beat dashboards" body="Ask a question, get an answer and the proof. No training needed." /></Reveal>
          <Reveal delay={180}><SimpleCard title="Local and accountable" body="Built in Canada for Canadian property managers. Data kept in Canada, and a real person to call when you need one." /></Reveal>
        </Grid>
      </section>
      <CtaBand title="Let me show you what it finds in your bills." sub="On a short call we show Nelvami working on bills like yours and answer every question. Nothing to prepare." />
    </>
  );
}
