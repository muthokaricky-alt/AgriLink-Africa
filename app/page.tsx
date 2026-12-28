import InterestForm from "@/components/InterestForm";

const pillars = [
  ["Farm intelligence", "Farm and crop records, planting dates and expected harvests in one place, with practical guidance to follow.", "Records planned for first release; guidance later"],
  ["Market connections", "Farmers list what is coming. Buyers say what they need. Our team helps match the two.", "Planned for first release"],
  ["Access to services", "Find input suppliers. Later, introductions to suitable, licensed finance and insurance providers.", "Under exploration"],
  ["Supply-chain insight", "Cooperatives and businesses see expected supply, only with farmers’ permission.", "Basic views first; forecasting later"],
];
const steps = [
  ["Create a farm profile", "Location, language and the crops you grow."],
  ["Keep simple records", "Planting dates, activities and a harvest estimate."],
  ["Get relevant guidance", "Planned, and reviewed by qualified agronomists."],
  ["Connect with buyers", "Assisted matching by a real person at first."],
  ["Learn from each season", "Completed sales and feedback improve the next one."],
];
const audiences = [
  ["Farmers and cooperatives", "Fewer scattered notebooks and phone calls. A record of your season and a clearer view of who may want your produce. Cooperatives can plan aggregation together.", "farmer", "Register farmer interest"],
  ["Buyers, retailers and processors", "Tell us the crop, quality, quantity and dates you need. We aim to help you find suppliers and plan procurement.", "buyer", "Share what you source"],
  ["Suppliers, NGOs and partners", "Help shape the pilot: field knowledge, input supply, logistics, agronomy, finance or programme support. No paid ranking in our directory.", "partner", "Start a conversation"],
];

export default function Home() {
  return (<>
    <section className="hero">
      <div>
        <h1>From the planting date to a buyer who’s waiting.</h1>
        <p>AgriLink Africa is building a platform designed to connect crop farmers’ records with buyers and agricultural services, starting in Kenya.</p>
        <p className="actions"><a className="btn" href="#approach">Explore our approach</a><a className="btn alt" href="#join">Partner with us</a></p>
      </div>
      <figure aria-label="Illustrative example of a farm season record">
        <figcaption>Example season record (illustration, not real data)</figcaption>
        {[["March", "Maize planted, 1 acre"], ["April", "First weeding logged"], ["June", "Harvest estimate added"], ["July", "Buyer enquiry received"], ["August", "Collection arranged"]].map(([m, e]) => <div key={m}><b>{m}</b><span>{e}</span></div>)}
      </figure>
    </section>
    <section>
      <h2>The gap between a good harvest and a good sale</h2>
      <p className="lead">Many farmers know their land well. The friction is often around it: records kept in heads or notebooks, advice that doesn’t fit the locality, buyers who are hard to find or coordinate with, and services spread across many channels. Buyers, in turn, can struggle to know what is coming and when. Every place is different, so we are testing these problems with farmers and buyers before building widely.</p>
    </section>
    <section id="approach" className="dark">
      <h2>Four parts of one crop journey</h2>
      <div className="rows">{pillars.map(([t, d, s]) => <article key={t}><h3>{t}</h3><p>{d}</p><small>{s}</small></article>)}</div>
    </section>
    <section>
      <h2>How it is designed to work</h2>
      <ol className="steps">{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
    </section>
    <section id="who">
      <h2>Who it’s for</h2>
      <div className="cols">{audiences.map(([t, d, r, c]) => <article key={t}><h3>{t}</h3><p>{d}</p><a href={`?role=${r}#join`}>{c}</a></article>)}</div>
    </section>
    <section id="roadmap">
      <h2>Kenya first, one step at a time</h2>
      <p className="lead">Our proposed pilot focuses on one crop and one county, chosen after field research. We do not yet have an operating footprint.</p>
      <div className="cols">
        <article><h3>Now: discovery</h3><p>Interviews with farmers, cooperatives and buyers.</p></article>
        <article><h3>Next: small pilot (planned)</h3><p>Records, listings, buyer requests and assisted matching.</p></article>
        <article><h3>Later: growth (under exploration)</h3><p>Guidance, partner services, more counties and then other African markets, each validated locally.</p></article>
      </div>
    </section>
    <section id="about">
      <h2>About us</h2>
      <p className="lead">Founded by Rick Muthoka Kyalo, a student at Strathmore University. Our mission is to build practical, accessible digital tools and trusted connections that help crop farmers manage production, reach markets and access relevant services.</p>
      <ul><li>Farmers come first: solve a costly, frequent problem before adding features.</li><li>Built for affordable phones and patchy networks.</li><li>Your data is shared only with your consent.</li><li>No guaranteed prices, buyers or yields. Claims follow evidence.</li></ul>
    </section>
    <section id="join">
      <h2>Get involved</h2>
      <p className="lead">Register your interest. It is not a contract or a promise of a sale.</p>
      <InterestForm />
    </section>
  </>);
}
