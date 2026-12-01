import { CtaBand, Faq, Grid, H2, PageIntro, Reveal, SimpleCard } from '@/components/site';

const ITEMS = [
  ['Your data stays in Canada', 'Everything is stored on servers in Canada, encrypted at rest and in transit.'],
  ['Passwords nobody can read', 'Portal logins sit in an encrypted vault. Not even our team can see them.'],
  ['Two-step sign-in for everyone', 'Every user signs in with a password and a second step on their phone.'],
  ['Nothing moves without you', 'Bills post only after an approval or a rule you set. Nelvami never pays bills or moves money.'],
  ['Limits you control', 'Choose who approves what, up to what amount, for which properties.'],
  ['A record that cannot be edited', 'Every fetch, check, approval and post is recorded with who, what and when.'],
  ['Private to your company', 'Your data is never shared with other clients and never used to train public AI models.'],
  ['Yours to take with you', 'Export every bill, record and approval at any time, in standard formats.'],
];
const LOG = [
  ['Nov 23, 6:02 am', 'Fetched EPCOR bill · Unit 1207'],
  ['Nov 23, 6:03 am', 'Flagged: tenant moved in Oct 1'],
  ['Nov 23, 8:41 am', 'Approved by Dana · note added'],
  ['Nov 23, 8:41 am', 'Posted to Yardi · PDF attached'],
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
        ['Where is our data stored?', 'In Canada, on Amazon Web Services in the Canada (Central) region.'],
        ['Who at Nelvami can see our data?', 'Only the people supporting your account, and only when needed to help you. Every access is logged.'],
        ['Do you use our data to train AI?', 'No. Your data is used only to run your account.'],
        ['Can we get a copy of your security details for our board?', 'Yes. Ask on your call and we will send a one-page summary.'],
      ]} />
      <CtaBand title="See your own bills handled in 15 minutes." sub="On a short call we show Nelvami working on bills like yours and answer every question. Nothing to prepare." />
    </>
  );
}
