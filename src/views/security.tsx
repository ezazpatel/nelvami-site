import { CtaBand, Faq, Grid, H2, PageIntro, Reveal, SimpleCard } from '@/components/site';

const ITEMS = [
  ['Encrypted everywhere', 'Your data is encrypted at rest and in transit.'],
  ['Passwords locked away', 'Portal logins sit in an encrypted vault that only the bill fetcher can open.'],
  ['Two-step sign-in for everyone', 'Every user signs in with a password and a second step on their phone.'],
  ['Nothing moves without you', 'Nothing goes to your books without your approval. Nelvami never pays bills or moves money.'],
  ['You choose who approves', 'Decide who on your team can approve bills.'],
  ['A record that cannot be edited', 'Every fetch, check, approval and export is recorded with who, what and when.'],
  ['Private to your company', 'Your data is never shared with other clients and never used to train public AI models.'],
  ['Yours to take with you', 'Export your bills at any time, in standard formats.'],
];
const LOG = [
  ['Nov 23, 6:02 am', 'Fetched EPCOR bill · Unit 1207'],
  ['Nov 23, 6:03 am', 'Flagged: up 138% on normal'],
  ['Nov 23, 8:41 am', 'Approved by Dana · note added'],
  ['Nov 23, 8:41 am', 'Exported for Yardi'],
];

export default function Security() {
  return (
    <>
      <PageIntro tag="Security" title="Your bills are sensitive. We treat them that way." sub="Built for property managers who answer to owners, boards and auditors. Here is exactly how we keep your data safe." />
      <section className="nv-wrap">
        <Grid min={260}>{ITEMS.map(([t, d], k) => <Reveal key={t} delay={(k % 4) * 70}><SimpleCard title={t} body={d} size={20} /></Reveal>)}</Grid>
      </section>
      <section className="nv-wrap" style={{ paddingTop: 88 }}>
        <Reveal className="flex flex-wrap items-center" style={{ background: 'var(--nv-ink)', color: 'var(--nv-bg)', borderRadius: 28, padding: 'clamp(28px,5vw,48px) clamp(22px,4vw,40px)', gap: 40 }}>
          <div className="flex flex-col" style={{ flex: '1 1 min(380px,100%)', gap: 12 }}>
            <H2 size={38} style={{ lineHeight: 1.1 }}>Every answer shows its proof.</H2>
            <p style={{ margin: 0, color: '#c9cfcf' }}>When Nelvami tells you something, it links to the bill or record behind it. When it changes something, the change is on record. No black boxes.</p>
          </div>
          <div className="flex flex-col" style={{ flex: '1 1 min(420px,100%)', background: '#263133', borderRadius: 18, padding: 22, fontSize: 15, gap: 10 }}>
            {LOG.map(([t, e], k) => (
              <Reveal key={k} delay={200 + k * 220} className="flex flex-wrap justify-between" style={{ gap: '2px 12px', color: k === LOG.length - 1 ? 'var(--nv-gold)' : '#c9cfcf' }}>
                <span>{t}</span><span>{e}</span>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>
      <Faq title="Security questions" items={[
        ['Who at Nelvami can see our data?', 'Only the people supporting your account, and only when needed to help you. Every change in your account is logged.'],
        ['Do you use our data to train AI?', 'No. Your data is used only to run your account.'],
        ['Can we get a copy of your security details for our board?', 'Yes. Ask on your call and we will send a one-page summary.'],
      ]} />
      <CtaBand title="See your own bills handled in 15 minutes." sub="On a short call we show Nelvami working on bills like yours and answer every question. Nothing to prepare." />
    </>
  );
}
