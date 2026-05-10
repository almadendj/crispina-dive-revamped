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

export default function Services() {
  return (
    <section id="services" className="services">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">What we do</span>
            <h2 style={{ marginTop: "18px" }}>
              Three ways to{" "}
              <span
                className="display-italic"
                style={{ color: "var(--coral)" }}
              >
                meet the ocean.
              </span>
            </h2>
          </div>
          <p className="lede">
            Pick a path — from a two-island reef snorkel to whale shark dives
            in Oslob. Every trip departs from Costabella, Lapu-Lapu City, Cebu.
          </p>
        </div>

        <div className="service-grid">
          <article className="service">
            <div className="service-art s1">
              <svg viewBox="0 0 400 200" preserveAspectRatio="none">
                <path
                  d="M0 140 C 80 100, 160 140, 240 130 C 320 120, 360 150, 400 130 L 400 200 L 0 200 Z"
                  fill="#06212E"
                  opacity=".7"
                />
                <circle cx="320" cy="50" r="22" fill="#F0A35E" opacity=".9" />
                <path
                  d="M0 180 C 100 160, 200 190, 300 170 C 350 160, 400 180, 400 180 L 400 200 L 0 200 Z"
                  fill="#041821"
                />
              </svg>
              <span className="tag">01 / Island hopping</span>
            </div>
            <div className="num">Service 01</div>
            <h3>Island Hopping</h3>
            <p className="desc">
              Choose 2 islands from our selection: San Vicente, Caohagan,
              Hilutungan, Nalusuan, and Sulpa Island. On the way back, catch the
              natural sardine run at Mundo Island if there&apos;s time.
            </p>
            <ul>
              <li>
                <span>Islands</span>
                <span className="v">Pick any 2 of 5</span>
              </li>
              <li>
                <span>Bonus stop</span>
                <span className="v">Mundo Island sardines</span>
              </li>
              <li>
                <span>Includes</span>
                <span className="v">Boat, snorkel gear</span>
              </li>
            </ul>
            <a href="#pricing" className="more">
              See packages
              <ArrowIcon />
            </a>
          </article>

          <article className="service">
            <div className="service-art s2">
              <svg viewBox="0 0 400 200" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="dive-rays" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#9FC0CE" stopOpacity=".5" />
                    <stop offset="1" stopColor="#06212E" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M120 0 L 160 200 L 80 200 Z" fill="url(#dive-rays)" />
                <path d="M280 0 L 320 200 L 240 200 Z" fill="url(#dive-rays)" />
                <g transform="translate(170 80)" fill="#041821">
                  <ellipse cx="20" cy="6" rx="8" ry="5" />
                  <rect x="14" y="9" width="14" height="20" rx="3" />
                  <path d="M10 30 L30 30 L34 50 L26 50 L20 36 L14 50 L6 50 Z" />
                </g>
                <path
                  d="M0 170 C 80 150, 160 180, 240 165 C 320 150, 360 175, 400 160 L 400 200 L 0 200 Z"
                  fill="#041821"
                />
              </svg>
              <span className="tag">02 / Scuba diving</span>
            </div>
            <div className="num">Service 02</div>
            <h3>Diving Packages</h3>
            <p className="desc">
              Guided fun dives all around Cebu — walls, reefs, wrecks and open
              water. We also run special trips to Oslob to dive alongside
              whale sharks, one of the ocean&apos;s most spectacular encounters.
            </p>
            <ul>
              <li>
                <span>Coverage</span>
                <span className="v">All around Cebu</span>
              </li>
              <li>
                <span>Special trip</span>
                <span className="v">Oslob whale sharks</span>
              </li>
              <li>
                <span>Includes</span>
                <span className="v">Tanks, weights, guide</span>
              </li>
            </ul>
            <a href="#pricing" className="more">
              See packages
              <ArrowIcon />
            </a>
          </article>

          <article className="service">
            <div className="service-art s3">
              <svg viewBox="0 0 400 200" preserveAspectRatio="none">
                <circle
                  cx="100"
                  cy="100"
                  r="60"
                  fill="none"
                  stroke="#FBF7EE"
                  strokeWidth="2"
                  opacity=".5"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="40"
                  fill="none"
                  stroke="#FBF7EE"
                  strokeWidth="2"
                  opacity=".7"
                />
                <path
                  d="M70 100 L 90 120 L 130 80"
                  stroke="#FBF7EE"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text
                  x="220"
                  y="80"
                  fontFamily="Georgia, serif"
                  fontSize="38"
                  fill="#FBF7EE"
                  fontStyle="italic"
                >
                  PADI
                </text>
                <text
                  x="220"
                  y="130"
                  fontFamily="Georgia, serif"
                  fontSize="38"
                  fill="#FBF7EE"
                  fontStyle="italic"
                >
                  SSI
                </text>
              </svg>
              <span className="tag">03 / Get certified</span>
            </div>
            <div className="num">Service 03</div>
            <h3>Get Your Dive License</h3>
            <p className="desc">
              Learn from Danilo &amp; Doris Almaden — the first couple PADI
              instructors in the Philippines. Open Water, Advanced, Rescue,
              Divemaster and specialty courses available.
            </p>
            <ul>
              <li>
                <span>Open Water</span>
                <span className="v">3 – 4 days</span>
              </li>
              <li>
                <span>Instructors</span>
                <span className="v">PADI certified</span>
              </li>
              <li>
                <span>Since</span>
                <span className="v">1981</span>
              </li>
            </ul>
            <a href="#pricing" className="more">
              See packages
              <ArrowIcon />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
