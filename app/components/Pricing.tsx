const CheckIcon = () => (
  <svg
    className="ck"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const ArrowIcon = () => (
  <svg
    className="arrow"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

export default function Pricing() {
  return (
    <section id="pricing" className="pricing">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">Packages &amp; pricing</span>
            <h2 style={{ marginTop: "18px" }}>
              Fair prices.
              <br />
              No{" "}
              <span
                className="display-italic"
                style={{ color: "var(--coral)" }}
              >
                hidden gear fees.
              </span>
            </h2>
          </div>
          <p className="lede">
            Contact us for current rates — gear, tanks, weights and guide fees
            are included. USD/EUR cards welcome.
          </p>
        </div>

        <div className="price-grid">
          <article className="price">
            <div className="price-name">
              Island <em>Hopping</em>
            </div>
            <div className="price-sub">2 islands · your choice</div>
            <div className="price-amt">
              <span className="ccy">₱</span>X,XXX
              <span className="per">/ guest</span>
            </div>
            <ul className="price-list">
              <li>
                <CheckIcon />
                Pick any 2 of 5 islands
              </li>
              <li>
                <CheckIcon />
                San Vicente, Caohagan, Hilutungan, Nalusuan, Sulpa
              </li>
              <li>
                <CheckIcon />
                Optional Mundo Island sardine run
              </li>
              <li>
                <CheckIcon />
                Boat &amp; snorkel gear included
              </li>
            </ul>
            <a href="#book" className="price-cta">
              Book Island Hop
              <ArrowIcon />
            </a>
          </article>

          <article className="price featured">
            <span className="price-flag">Most booked</span>
            <div className="price-name">
              Diving <em>Package</em>
            </div>
            <div className="price-sub">Fun dives all around Cebu</div>
            <div className="price-amt">
              <span className="ccy">₱</span>XX,XXX
              <span className="per">/ guest</span>
            </div>
            <ul className="price-list">
              <li>
                <CheckIcon />
                Guided dives around Cebu
              </li>
              <li>
                <CheckIcon />
                Oslob whale shark dives available
              </li>
              <li>
                <CheckIcon />
                All tanks, weights, full gear
              </li>
              <li>
                <CheckIcon />
                Expert PADI-certified guides
              </li>
              <li>
                <CheckIcon />
                Multi-day options available
              </li>
            </ul>
            <a href="#book" className="price-cta">
              Book Dive Package
              <ArrowIcon />
            </a>
          </article>

          <article className="price">
            <div className="price-name">
              License <em>Course</em>
            </div>
            <div className="price-sub">PADI Open Water certification</div>
            <div className="price-amt">
              <span className="ccy">₱</span>XX,XXX
              <span className="per">/ student</span>
            </div>
            <ul className="price-list">
              <li>
                <CheckIcon />
                PADI eLearning &amp; manual
              </li>
              <li>
                <CheckIcon />
                Confined + open water dives
              </li>
              <li>
                <CheckIcon />
                Taught by Danilo &amp; Doris Almaden
              </li>
              <li>
                <CheckIcon />
                International cert card &amp; logbook
              </li>
            </ul>
            <a href="#book" className="price-cta">
              Start Open Water
              <ArrowIcon />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
