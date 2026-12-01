import { BookingTrigger } from '@/components/booking';
import { Link } from 'wouter';
import { Check, CtaBand, Faq, Grid, H2, PageIntro, Reveal, SimpleCard } from '@/components/site';

const INCLUDED = ['Done-for-you setup', 'Every utility portal you use', 'Vendor invoices and receipts', 'Duplicate, spike and missing-bill checks', 'Posting to your accounting system', 'Access for your whole team', 'Approval rules and limits', 'Full record of every action', 'A year of past bills reviewed for refunds', 'Support from a real person in Edmonton'];
const REPLACES = [
  ['Hours of data entry', 'Logging into portals, downloading, renaming and keying every bill.'],
  ['Late fees', 'Bills that never arrived or sat in the wrong inbox.'],
  ['Paying twice', 'Duplicate invoices and bills listed twice in a spreadsheet.'],
  ['Tenant usage', 'Power and gas still in the owner name after a tenant moves in.'],
];

export default function Pricing() {
  return (
    <>
      <PageIntro tag="Pricing" title="One monthly fee. Everything included." sub="Priced by the number of doors you manage. Everything below comes with every plan." />
      <section className="nv-wrap flex flex-wrap items-stretch" style={{ gap: 24 }}>
        <Reveal className="nv-card flex flex-col" style={{ flex: '1 1 min(520px,100%)', borderRadius: 26, padding: 'clamp(24px,5vw,36px)', gap: 18 }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--nv-mute)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Everything in one plan</span>
          <ul className="grid" style={{ margin: 0, padding: 0, listStyle: 'none', gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px,100%), 1fr))', gap: '14px 24px' }}>
            {INCLUDED.map((x) => <li key={x} className="flex" style={{ gap: 12 }}><Check />{x}</li>)}
          </ul>
        </Reveal>
        <Reveal delay={120} className="flex flex-col justify-between" style={{ flex: '1 1 min(340px,100%)', background: 'var(--nv-ink)', color: 'var(--nv-bg)', borderRadius: 26, padding: 'clamp(24px,5vw,36px)', gap: 18 }}>
          <div className="flex flex-col" style={{ gap: 12 }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--nv-gold)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Your price</span>
            <div className="nv-display" style={{ fontSize: 40, lineHeight: 1.1 }}>Based on your doors</div>
            <p style={{ margin: 0, color: '#c9cfcf' }}>Tell us how many doors and accounts you manage and we will give you an exact monthly price on the call. We will also show you what a review of your past bills is likely to turn up.</p>
          </div>
          <BookingTrigger className="nv-cta" style={{ padding: 18, fontSize: 18, textAlign: 'center', boxShadow: 'none' }} testId="button-pricing-book">Show me how it works</BookingTrigger>
        </Reveal>
      </section>
      <section className="nv-wrap flex flex-col" style={{ paddingTop: 88, gap: 32 }}>
        <Reveal style={{ maxWidth: 720 }}>
          <H2 style={{ marginBottom: 10 }}>What it replaces.</H2>
          <p style={{ margin: 0, color: 'var(--nv-body)', fontSize: 19 }}>Most of the cost of AP is hidden in hours and small leaks. Nelvami takes both off your plate.</p>
        </Reveal>
        <Grid>{REPLACES.map(([t, d], k) => <Reveal key={t} delay={k * 80}><SimpleCard title={t} body={d} /></Reveal>)}</Grid>
      </section>
      <Faq title="Pricing questions" items={[['What if we add properties?', 'Your price follows your door count. Add a building and we connect it for you.'], ['Can we leave and keep our data?', 'Yes. Your bills and records are yours. Export everything at any time.']]} />
      <CtaBand title="Get your exact price in 15 minutes." sub="We will look at your portfolio, show you Nelvami on bills like yours, and give you a number on the call." />
    </>
  );
}
