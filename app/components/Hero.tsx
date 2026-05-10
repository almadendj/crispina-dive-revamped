import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <span className="eyebrow" style={{ color: "var(--mist)" }}>
              PADI Certified · Est. 1981 · Lapu-Lapu City, Cebu
            </span>
            <h1 style={{ marginTop: "22px" }}>
              <span className="line">Explore the deep.</span>
              <span className="line">
                Discover the <em>islands.</em>
              </span>
            </h1>
            <p className="hero-tag">
              Since 1981, Crispina Dive has been taking divers from all over the
              world into the waters of Cebu — from vibrant coral reefs to
              whale shark encounters in Oslob. Guided by Danilo &amp; Doris
              Almaden, the first couple PADI instructors in the Philippines.
            </p>
            <div className="hero-cta-row">
              <a href="#book" className="btn btn-primary">
                Book a Dive
                <svg
                  className="arrow"
                  width="16"
                  height="16"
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
              </a>
              <a href="#services" className="btn btn-ghost">
                Browse tours
              </a>
            </div>
            <div className="hero-meta">
              <div className="meta-item">
                <div className="num">
                  <em>44</em>yrs
                </div>
                <div className="lbl">Diving since 1981</div>
              </div>
              <div className="meta-item">
                <div className="num">1st</div>
                <div className="lbl">Couple PADI instructors in PH</div>
              </div>
              <div className="meta-item">
                <div className="num">6+</div>
                <div className="lbl">Island destinations</div>
              </div>
              <div className="meta-item">
                <div className="num">4.9<span style={{ color: "var(--sun)" }}>★</span></div>
                <div className="lbl">Tripadvisor &amp; Google</div>
              </div>
            </div>
          </div>

          <aside className="hero-card" aria-label="Danilo and Doris Almaden">
            <span className="stamp">Your instructors</span>
            <div className="reef" role="img" aria-label="Danilo and Doris Almaden, owners of Crispina Dive" style={{ aspectRatio: "4/5", position: "relative", overflow: "hidden", borderRadius: "16px" }}>
              <Image
                src="/owners.jpg"
                alt="Danilo and Doris Almaden — owners of Crispina Dive and first couple PADI instructors in the Philippines"
                fill
                style={{ objectFit: "cover", objectPosition: "center top" }}
                priority
              />
            </div>
            <div className="hero-card-body">
              <div>
                <div className="label">Founders &amp; Lead Instructors</div>
                <div className="title">Danilo &amp; Doris Almaden</div>
              </div>
              <span className="badge">
                <span className="dot" />
                PADI · Since 1981
              </span>
            </div>
          </aside>
        </div>
      </div>

      <svg
        className="wave"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0,40 C160,80 320,0 480,30 C640,60 800,80 960,50 C1120,20 1280,40 1440,30 L1440,80 L0,80 Z"
        />
      </svg>
    </section>
  );
}
