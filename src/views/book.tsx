import { Check, Reveal } from '@/components/site';
import { TidyCalEmbed } from '@/components/booking';

export default function Book() {
  return (
    <>
      <section className="nv-wrap flex flex-wrap items-start" style={{ paddingTop: 'clamp(32px,6vw,56px)', paddingBottom: 64, gap: 40 }}>
        <div className="flex flex-col" style={{ flex: '1 1 min(330px,100%)', gap: 18 }}>
          <span className="nv-rise" style={{ color: 'var(--nv-rust)', fontWeight: 600, fontSize: 14, letterSpacing: '0.04em', textTransform: 'uppercase' }}>A direct conversation</span>
          <h1 className="nv-display nv-rise" style={{ margin: 0, fontSize: 'clamp(38px,6vw,54px)', lineHeight: 1.04, letterSpacing: '-0.04em' }}>See it work on bills like yours.</h1>
          <p className="nv-rise" style={{ margin: 0, color: 'var(--nv-body)', fontSize: 19, animationDelay: '80ms' }}>Book a 15-minute video call with Nelvami’s founder. Bring a question, or simply see how the work gets done.</p>
          <ul className="flex flex-col nv-rise" style={{ margin: '8px 0 0', padding: 0, listStyle: 'none', gap: 14, animationDelay: '160ms' }}>
            {[
              'Watch Nelvami fetch, check and post real utility bills.',
              'Ask anything about your accounts-payable workflow.',
              'Get a clear view of pricing and what setup involves.',
            ].map((item) => <li key={item} className="flex" style={{ gap: 12 }}><Check /><span>{item}</span></li>)}
          </ul>
          <div className="nv-card nv-rise flex items-center" style={{ marginTop: 8, gap: 14, borderRadius: 18, padding: '16px 18px', animationDelay: '240ms' }}>
            <div className="nv-display flex items-center justify-center" aria-hidden="true" style={{ width: 52, height: 52, flex: 'none', borderRadius: '50%', background: 'var(--nv-sand)', fontSize: 20, color: 'var(--nv-rust)' }}>E</div>
            <div><div style={{ fontWeight: 600 }}>You’ll talk to Ezaz</div><div style={{ fontSize: 15, color: 'var(--nv-mute)' }}>Founder of Nelvami</div></div>
          </div>
          <div className="nv-rise" style={{ borderLeft: '2px solid var(--nv-teal)', paddingLeft: 16, marginTop: 2, color: 'var(--nv-body)', fontSize: 14, animationDelay: '300ms' }}>
            <strong style={{ color: 'var(--nv-ink)' }}>Where:</strong> Video call · times shown in your time zone<br />
            <span>Each call is 15 minutes.</span>
          </div>
        </div>

        <Reveal className="nv-card flex flex-col" style={{ flex: '1 1 min(520px,100%)', minWidth: 0, borderRadius: 26, padding: 'clamp(20px,4vw,30px)', boxShadow: '0 10px 40px rgba(28,35,38,0.08)', gap: 20 }}>
          <div>
            <p style={{ margin: '0 0 5px', color: 'var(--nv-rust)', fontWeight: 600, fontSize: 14 }}>15 minutes · video call</p>
            <h2 className="nv-display" style={{ margin: 0, fontSize: 26, lineHeight: 1.15 }}>Choose a time that works.</h2>
          </div>
          <TidyCalEmbed minHeight={620} />
        </Reveal>
      </section>
    </>
  );
}
