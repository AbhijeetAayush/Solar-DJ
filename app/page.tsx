import { Parallax } from "@/components/parallax";
import { VisitForm } from "@/components/visit-form";

const faq = [
  {
    question: "Who can apply under PM Surya Ghar?",
    answer:
      "A residential consumer with a valid domestic connection, an Indian citizen, and a roof suitable for the modules. The same system should not already have taken this subsidy. Group housing can apply for shared facilities, including EV charging, within the scheme limits.",
  },
  {
    question: "How much is the central subsidy?",
    answer:
      "The Government of West Bengal publishes up to ₹78,000. Up to 2 kW is ₹30,000 per kW. The next kilowatt, up to 3 kW, is ₹18,000. Above 3 kW the central amount stays ₹78,000. The national portal confirms the figure for a connection.",
  },
  {
    question: "Where is the application made?",
    answer:
      "On pmsuryaghar.gov.in. Choose West Bengal, then WBSEDCL, and use the consumer number. Mitra Constructions can be selected there as an enlisted vendor. This website does not submit the application.",
  },
  {
    question: "When is the subsidy paid?",
    answer:
      "After installation, inspection, and the net meter, the central amount is sent to the beneficiary’s bank account. It is not taken off a price on this page.",
  },
];

const steps = [
  ["Register", "On pmsuryaghar.gov.in, with West Bengal, WBSEDCL, and the consumer number."],
  ["Feasibility", "WBSEDCL checks whether the connection and the transformer can take the plant."],
  ["Vendor", "Select Mitra Constructions on the portal as the enlisted vendor."],
  ["Install", "Modules, structure, and earthing, then the work completion papers."],
  ["Meter", "Inspection and the net meter. Daytime use stays in the house. Surplus can go to the grid."],
  ["Bank", "The central subsidy is credited to the beneficiary’s account."],
] as const;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HomeAndConstructionBusiness",
      name: "M/s Mitra Constructions",
      description:
        "Rooftop solar and electrical work for households in West Bengal. WBSEDCL and PM Surya Ghar enlisted vendor.",
      areaServed: { "@type": "State", name: "West Bengal" },
      knowsAbout: [
        "Rooftop solar",
        "PM Surya Ghar Muft Bijli Yojana",
        "WBSEDCL net metering",
        "Residential electrical work",
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a className="skip" href="#content">
        Skip to the measures
      </a>
      <header className="frame" id="top">
        <nav className="nav" aria-label="Page">
          <a className="brand" href="#top">
            M/s Mitra Constructions
          </a>
          <a className="nav-visit" href="#visit">
            Visit
          </a>
          <ul>
            <li>
              <a href="#measured">Measures</a>
            </li>
            <li>
              <a href="#scheme">Scheme</a>
            </li>
            <li>
              <a href="#electrical">Electrical</a>
            </li>
          </ul>
        </nav>
        <div className="hero-stage">
          <div className="hero-media">
            <Parallax className="hero-drift" speed={0.16} range={40}>
              <picture className="hero-picture">
                <source media="(min-width: 900px)" srcSet="/photos/hero-wide.jpg" />
                <img
                  src="/photos/hero-phone.jpg"
                  alt="A modern villa roof in clear late light, with a precise run of dark modules."
                  className="hero-photo"
                />
              </picture>
            </Parallax>
          </div>
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero" id="content">
            <div>
              <h1>The roof, before a promise</h1>
              <p className="aside">Roddur falls on the barandah first.</p>
              <div className="hero-rule" />
            </div>
            <a className="visit-link" href="#visit">
              Request a visit
            </a>
          </div>
        </div>
      </header>
      <main>
        <section className="section" id="measured" aria-labelledby="measured-title">
          <h2 id="measured-title">What is measured</h2>
          <div className="cards cards-3">
            <article className="card">
              <h3>The roof</h3>
              <p>The part that can hold the modules, measured before anything is promised.</p>
            </article>
            <article className="card">
              <h3>The load</h3>
              <p>The sanctioned load on the meter by the stair.</p>
            </article>
            <article className="card">
              <h3>The scheme</h3>
              <p>Whether this connection can still apply under PM Surya Ghar.</p>
            </article>
          </div>
        </section>

        <section className="section" aria-labelledby="visit-look">
          <article className="media-card">
            <div className="plate-frame">
              <Parallax className="plate-drift" speed={0.12} range={28}>
                <img
                  src="/photos/module-edge.jpg"
                  alt="A modern module meeting a clean concrete parapet, with a precise seal along the frame."
                  className="plate-photo"
                />
              </Parallax>
            </div>
            <div className="media-copy">
              <h2 id="visit-look">What a visit looks at</h2>
              <p>
                Mitra Constructions fits rooftop solar and electrical work for houses in West Bengal. WBSEDCL and PM
                Surya Ghar enlisted vendor.
              </p>
              <p>The tailor measures the cloth before it is cut. A roof in the para gets the same care.</p>
              <ul className="lines">
                <li>The part of the roof that can hold the modules</li>
                <li>The sanctioned load on the meter by the stair</li>
                <li>Whether this connection can still apply</li>
              </ul>
            </div>
          </article>
        </section>

        <section className="section scheme" id="scheme" aria-labelledby="scheme-title">
          <h2 id="scheme-title">The subsidy reaches your bank</h2>
          <p className="lede">
            PM Surya Ghar: Muft Bijli Yojana pays the central subsidy to you, after the system is installed and the net
            meter is in. The amount is the scheme’s, not a discount written here.
          </p>
          <ol className="cards cards-2">
            {steps.map(([name, text]) => (
              <li className="card" key={name}>
                <h3>{name}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <h2 id="bands" className="later">
            What the scheme publishes
          </h2>
          <div className="card table-card">
            <table>
              <caption>
                Central subsidy published by the Government of West Bengal for PM Surya Ghar. Confirm the live figure
                on the national portal before you rely on it.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Capacity</th>
                  <th scope="col">Central subsidy</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Up to 2 kW</td>
                  <td>₹30,000 per kW, up to ₹60,000</td>
                </tr>
                <tr>
                  <td>Up to 3 kW</td>
                  <td>₹18,000 for the kilowatt above 2 kW, up to ₹78,000</td>
                </tr>
                <tr>
                  <td>Above 3 kW</td>
                  <td>₹78,000</td>
                </tr>
                <tr>
                  <td>Group housing, shared use</td>
                  <td>₹18,000 per kW, within the scheme’s cap</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="section" id="electrical" aria-labelledby="electrical-title">
          <article className="media-card media-card-flip">
            <div className="plate-frame">
              <Parallax className="plate-drift" speed={0.12} range={28}>
                <img
                  src="/photos/modern-board.jpg"
                  alt="A slim black switch plate on a pale wall beside a contemporary stair."
                  className="plate-photo"
                />
              </Parallax>
            </div>
            <div className="media-copy">
              <h2 id="electrical-title">Electrical, in the same visit</h2>
              <p>The roof and the board are one house. The visit can look at both.</p>
              <ul className="lines">
                <li>Wiring and the distribution board</li>
                <li>Earthing</li>
                <li>A load change, if the sanctioned load is too small for the plant</li>
              </ul>
            </div>
          </article>
        </section>

        <section className="section" aria-labelledby="questions">
          <h2 id="questions">Questions, answered</h2>
          <div className="cards">
            {faq.map((item) => (
              <article className="card" key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section visit-close" id="visit" aria-labelledby="visit-title">
          <div className="visit-grid">
            <div className="visit-intro">
              <h2 id="visit-title">Request a visit</h2>
              <p>Leave the measures of the enquiry. Nothing is sent until a phone or email is published.</p>
            </div>
            <VisitForm />
          </div>
        </section>
      </main>
      <footer className="foot">
        <p>West Bengal. Rooftop solar and electrical work.</p>
        <p>
          <a href="https://pmsuryaghar.gov.in/">National portal</a>
          {" · "}
          <a href="https://wb.gov.in/government-schemes-details-pm-surya-ghar-muft-bijli-yojana-scheme.aspx">
            State scheme note
          </a>
        </p>
      </footer>
    </>
  );
}
