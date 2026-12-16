import { FirmReel } from "@/components/firm-reel";
import { HouseGate } from "@/components/house-gate";
import { SchoolChronology } from "@/components/school-chronology";
import { VisitForm } from "@/components/visit-form";
import { firm, firmAddress } from "@/lib/firm";

const faq = [
  {
    question: "What do you do at the house?",
    answer:
      "We fit rooftop solar and electrical work for homes in West Bengal. The visit looks at the roof that can hold the modules, the meter by the stair, and the board inside. We are a WBSEDCL and PM Surya Ghar enlisted vendor, number 504187.",
  },
  {
    question: "Can you handle the scheme as well?",
    answer:
      "Yes, when the connection can still apply. You register on pmsuryaghar.gov.in with West Bengal, WBSEDCL, and the consumer number, and you can select Mitra Construction there. This website does not submit the application, and it does not quote a price.",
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
  ["Choose us", "Select M/s Mitra Construction on the portal. Enlisted vendor 504187."],
  ["The fitting", "We put up the modules, the structure, and the earthing, then the completion papers."],
  ["The meter", "WBSEDCL inspects and fits the net meter. Daytime use stays in the house. Surplus can go to the grid."],
  ["Your bank", "The central subsidy is credited to you, after the plant is in."],
] as const;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HomeAndConstructionBusiness",
      name: firm.name,
      description:
        "M/s Mitra Construction takes the rooftop plant and the electrical work for houses in West Bengal, from Mukherjee Para, Barasat. Ask for Dwijen Das.",
      telephone: firm.phoneTel,
      email: firm.email,
      taxID: firm.gstin,
      identifier: firm.vendor,
      address: {
        "@type": "PostalAddress",
        streetAddress: firm.street,
        addressLocality: firm.locality,
        addressRegion: firm.region,
        postalCode: firm.pin,
        addressCountry: "IN",
      },
      contactPoint: {
        "@type": "ContactPoint",
        name: firm.person,
        telephone: firm.phoneTel,
        email: firm.email,
        contactType: "customer service",
        areaServed: "West Bengal",
      },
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
            M/s Mitra Construction
          </a>
          <a className="nav-visit" href="#visit">
            Visit
          </a>
          <ul>
            <li>
              <a href="#measured">The roof</a>
            </li>
            <li>
              <a href="#firm">The firm</a>
            </li>
            <li>
              <a href="#electrical">Wiring</a>
            </li>
            <li>
              <a href="#barasat">Barasat</a>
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
                Mitra Construction is the firm for the solar roof and the electrical work under it, for houses in
                West Bengal. Roddur on the barandah. Current in the rooms.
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
        <section className="section" id="firm" aria-labelledby="firm-title">
          <div className="firm">
            <div className="firm-copy">
              <h2 id="firm-title">One firm, for the whole house</h2>
              <p>
                Mitra Construction takes a house in West Bengal from the parapet to the board. The plant, the wiring
                it depends on, and, where the connection can still apply, the vendor you select on the national portal.
              </p>
              <p>A roof that only looks finished is not the work. The current has to arrive in the rooms.</p>
              <ul className="lines">
                <li>The roof that can hold the modules</li>
                <li>The plant, the structure, and the earthing</li>
                <li>The board, the wiring, and the sanctioned load</li>
              </ul>
            </div>
            <FirmReel />
          </div>
        </section>

        <section className="section" id="measured" aria-labelledby="measured-title">
          <h2 id="measured-title">A room changes when the roof works</h2>
          <HouseGate />
          <p className="lede">
            This is why the firm exists. Bengal already knows what a dark room costs. The counts below are public
            school figures, not a list of our jobs. They are the reason a house deserves a roof that makes its own
            current.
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
          <h2 id="visit-look">We come to the house first</h2>
          <p className="lede">
            The visit is how Mitra Construction begins. We measure before we fit, and we can be selected on the
            national portal as a WBSEDCL and PM Surya Ghar enlisted vendor.
          </p>
          <p>The tailor measures the cloth before it is cut. A roof in the para gets the same care.</p>
          <ul className="lines">
            <li>The part of the roof that can hold the modules</li>
            <li>The sanctioned load on the meter by the stair</li>
            <li>Whether this connection can still take the scheme</li>
          </ul>
        </section>

        <section className="section scheme" id="scheme" aria-labelledby="scheme-title">
          <h2 id="scheme-title">The scheme pays you. We fit the plant.</h2>
          <p className="lede">
            PM Surya Ghar: Muft Bijli Yojana is how a home rooftop is paid for. You apply, you can select Mitra
            Constructions, and after the plant and the net meter the central amount is paid to your bank. It is not a
            discount written on this page.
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
                The same hands can take the wiring. A solar roof on a tired board is not a finished house.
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
                Leave your name, the place, and a mobile number. We prepare a note you can send to {firm.person}. You
                can also call {firm.phoneDisplay}.
              </p>
            </div>
            <VisitForm />
          </div>
        </section>

        <section className="section" id="barasat" aria-labelledby="barasat-title">
          <div className="place">
            <div>
              <h2 id="barasat-title">Mukherjee Para, Barasat</h2>
              <p className="lede">
                {firm.name} works from this address. For a visit, ask for {firm.person}.
              </p>
              <address>{firmAddress}</address>
              <ul className="lines">
                <li>GSTIN {firm.gstin}</li>
                <li>WBSEDCL and PM Surya Ghar enlisted vendor, {firm.vendor}</li>
                <li>{firm.person}</li>
                <li>
                  <a href={`tel:${firm.phoneTel}`}>{firm.phoneDisplay}</a>
                </li>
                <li>
                  <a href={`mailto:${firm.email}`}>{firm.email}</a>
                </li>
              </ul>
            </div>
            <figure className="place-map">
              <iframe
                title={`Map of ${firmAddress}`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(firm.mapQuery)}&z=16&hl=en&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <figcaption>
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(firm.mapQuery)}`}>
                  Open the map
                </a>
              </figcaption>
            </figure>
          </div>
        </section>
      </main>
      <footer className="foot">
        <p>
          {firm.name}. {firm.street}, {firm.locality} {firm.pin}.
        </p>
        <p>
          <a href={`tel:${firm.phoneTel}`}>{firm.person}, {firm.phoneDisplay}</a>
          {" · "}
          <a href={`mailto:${firm.email}`}>{firm.email}</a>
        </p>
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
