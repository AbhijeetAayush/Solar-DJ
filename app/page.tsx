import { HouseGate } from "@/components/house-gate";
import { SchoolChronology } from "@/components/school-chronology";
import { VisitForm } from "@/components/visit-form";

const faq = [
  {
    question: "What do you do at the house?",
    answer:
      "We fit rooftop solar and electrical work for homes in West Bengal. The visit looks at the roof that can hold the modules, the meter by the stair, and the board inside. We are a WBSEDCL and PM Surya Ghar enlisted vendor, as we state it.",
  },
  {
    question: "Can you handle the scheme as well?",
    answer:
      "Yes, when the connection can still apply. You register on pmsuryaghar.gov.in with West Bengal, WBSEDCL, and the consumer number, and you can select Mitra Constructions there. This website does not submit the application, and it does not quote a price.",
  },
  {
    question: "Who can apply under PM Surya Ghar?",
    answer:
      "A residential consumer with a valid domestic connection, an Indian citizen, and a roof suitable for the modules. The same system should not already have taken this subsidy. Group housing can apply for shared facilities, including EV charging, within the scheme limits.",
  },
  {
    question: "How much comes back to me?",
    answer:
      "The Government of West Bengal publishes up to ₹78,000, paid to your bank after the plant, the inspection, and the net meter. Up to 2 kW is ₹30,000 per kW. The next kilowatt, up to 3 kW, is ₹18,000. Above 3 kW the central amount stays ₹78,000. The national portal confirms the figure for a connection.",
  },
];

const steps = [
  ["The visit", "We come to the house and measure the roof, the load, and the board."],
  ["Your application", "You register on pmsuryaghar.gov.in with West Bengal, WBSEDCL, and the consumer number."],
  ["Choose us", "Select Mitra Constructions on the portal. We are an enlisted vendor."],
  ["The fitting", "We put up the modules, the structure, and the earthing, then the completion papers."],
  ["The meter", "WBSEDCL inspects and fits the net meter. Daytime use stays in the house. Surplus can go to the grid."],
  ["Your bank", "The central subsidy is credited to you, after the plant is in."],
] as const;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HomeAndConstructionBusiness",
      name: "M/s Mitra Constructions",
      description:
        "Mitra Constructions fits rooftop solar and electrical work for houses in West Bengal. Ask for a visit. WBSEDCL and PM Surya Ghar enlisted vendor.",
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
        Skip to content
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
              <a href="#measured">The roof</a>
            </li>
            <li>
              <a href="#house">Your house</a>
            </li>
            <li>
              <a href="#electrical">Wiring</a>
            </li>
          </ul>
        </nav>
        <div className="hero-stage">
          <div className="hero-media">
            <div className="hero-drift">
              <picture className="hero-picture">
                <source media="(min-width: 900px)" srcSet="/photos/hero-wide.webp" type="image/webp" />
                <img
                  src="/photos/hero-phone.webp"
                  alt="A modern villa roof in clear late light, with a precise run of dark modules."
                  width={720}
                  height={1280}
                  fetchPriority="high"
                  decoding="async"
                  className="hero-photo"
                />
              </picture>
            </div>
          </div>
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero" id="content">
            <div>
              <h1>The roof, put to work</h1>
              <p className="aside">
                Mitra Constructions fits solar and the wiring for houses in West Bengal. Roddur on the barandah.
                Current in the rooms.
              </p>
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
          <h2 id="measured-title">A room changes when the roof works</h2>
          <HouseGate />
          <p className="lede">
            Bengal already knows what a dark room costs. These are public school counts, not a list of our jobs. They
            are the reason a house deserves a roof that makes its own current.
          </p>
          <SchoolChronology
            steps={[
              {
                year: "2015–16",
                title: "Earlier",
                body: "Fewer than 13 in 100 West Bengal schools had electricity. A hot afternoon had no fan to count on, and a dark room had no light.",
                source: "DISE 2015–16, as reported in October 2016.",
              },
              {
                year: "2025",
                title: "Now",
                body: "By 31 March 2025, 90,998 of 93,715 schools reported electricity that worked. A computer for teaching was reported in 22,721. Internet, in 17,441. The light has reached most rooms. The screen has not.",
                source: "UDISE+ 2024–25, Ministry of Education.",
              },
              {
                year: "2023–25",
                title: "The panel",
                body: "4,835 schools reported a solar panel, 5.2%. A year earlier the count was 4,393. The rise is real, and most roofs are still bare.",
                source: "UDISE+ 2023–24 and 2024–25.",
              },
              {
                year: "Further",
                title: "The further change",
                body: "WBREDA has published grid rooftop plants on 2,089 aided and sponsored schools, 19.105 MWp. The published aim is a lower electricity bill, and a plant the class can see. The state has said it wants this on every school roof that can take it.",
                source: "WBREDA solar programme",
                sourceHref: "https://nres.wb.gov.in/solar_energy",
              },
            ]}
          />
        </section>

        <section className="section" id="house" aria-labelledby="visit-look">
          <article className="media-card reveal">
            <div className="plate-frame">
              <div className="plate-drift">
                <img
                  src="/photos/module-edge.webp"
                  srcSet="/photos/module-edge.webp 750w"
                  sizes="(min-width: 900px) 42vw, 100vw"
                  alt="A modern module meeting a clean concrete parapet, with a precise seal along the frame."
                  width={750}
                  height={563}
                  loading="lazy"
                  decoding="async"
                  className="plate-photo"
                />
              </div>
            </div>
            <div className="media-copy">
              <h2 id="visit-look">We come to the house first</h2>
              <p>
                Mitra Constructions is the firm you ask onto the roof. We measure before we fit, and we can be selected
                on the national portal as a WBSEDCL and PM Surya Ghar enlisted vendor.
              </p>
              <p>The tailor measures the cloth before it is cut. A roof in the para gets the same care.</p>
              <ul className="lines">
                <li>The part of the roof that can hold the modules</li>
                <li>The sanctioned load on the meter by the stair</li>
                <li>Whether this connection can still take the scheme</li>
              </ul>
            </div>
          </article>
        </section>

        <section className="section scheme" id="scheme" aria-labelledby="scheme-title">
          <h2 id="scheme-title">The scheme pays you. We fit the plant.</h2>
          <p className="lede">
            PM Surya Ghar: Muft Bijli Yojana is the central scheme for a home rooftop. You apply, you choose us, and
            after the plant and the net meter the central amount is paid to your bank. It is not a discount written on
            this page.
          </p>
          <ol className="cards cards-2 reveal">
            {steps.map(([name, text]) => (
              <li className="card" key={name}>
                <h3>{name}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <h2 id="bands" className="later">
            The amount published for a home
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
          <article className="media-card media-card-flip reveal">
            <div className="plate-frame">
              <div className="plate-drift">
                <img
                  src="/photos/modern-board.webp"
                  srcSet="/photos/modern-board.webp 750w"
                  sizes="(min-width: 900px) 42vw, 100vw"
                  alt="A slim black switch plate on a pale wall beside a contemporary stair."
                  width={750}
                  height={563}
                  loading="lazy"
                  decoding="async"
                  className="plate-photo"
                />
              </div>
            </div>
            <div className="media-copy">
              <h2 id="electrical-title">The wiring, from the same hands</h2>
              <p>
                A solar roof on a tired board is half a job. Ask us to look at the wiring while we are in the house.
              </p>
              <ul className="lines">
                <li>Wiring and the distribution board</li>
                <li>Earthing</li>
                <li>A load change, if the sanctioned load is too small for the plant</li>
              </ul>
            </div>
          </article>
        </section>

        <section className="section" aria-labelledby="questions">
          <h2 id="questions">Before you ask us over</h2>
          <div className="faqs">
            {faq.map((item, index) => (
              <details key={item.question} className="faq" name="questions" open={index === 0 ? true : undefined}>
                <summary>
                  <span>{item.question}</span>
                  <span className="faq-mark" aria-hidden="true" />
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="section visit-close" id="visit" aria-labelledby="visit-title">
          <div className="visit-grid reveal">
            <div className="visit-intro">
              <h2 id="visit-title">Ask us to the house</h2>
              <p>
                Leave your name, the place, and a mobile number. We prepare a note of the visit. Nothing is sent until
                a phone or email is published.
              </p>
            </div>
            <VisitForm />
          </div>
        </section>
      </main>
      <footer className="foot">
        <p>M/s Mitra Constructions. Rooftop solar and electrical work for houses in West Bengal.</p>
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
