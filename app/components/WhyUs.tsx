export default function WhyUs() {
  return (
    <section id="why" className="why">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow" style={{ color: "var(--mist)" }}>
              Why Crispina
            </span>
            <h2 style={{ marginTop: "18px" }}>
              Diving Cebu{" "}
              <span className="display-italic" style={{ color: "var(--sun)" }}>
                since 1981.
              </span>
            </h2>
          </div>
          <p className="lede">
            What began as Crispina Aquatics at Costabella Tropical Beach Resort
            has grown into one of the Philippines&apos; most trusted dive
            operations — still family-run, still personal.
          </p>
        </div>

        <div className="why-grid">
          <div className="why-cell">
            <div className="ic">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4Z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>
            <div>
              <h4>
                Safety <em>first.</em>
                <br />
                Always.
              </h4>
              <p>
                Oxygen on board, thorough briefings, and conditions checked
                before every drop. Over four decades of diving with zero
                serious incidents.
              </p>
            </div>
            <div className="meta">44 yrs · 0 incidents</div>
          </div>

          <div className="why-cell">
            <div className="ic">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="8" r="3" />
                <circle cx="5" cy="12" r="2.5" />
                <circle cx="19" cy="12" r="2.5" />
                <path d="M3 20c0-3 3-5 9-5s9 2 9 5" />
              </svg>
            </div>
            <div>
              <h4>
                Pioneer <em>instructors</em> of the Philippines.
              </h4>
              <p>
                Danilo &amp; Doris Almaden are the first couple to both hold
                PADI instructor certifications in the Philippines — a legacy
                that&apos;s shaped generations of divers.
              </p>
            </div>
            <div className="meta">1st couple PADI instructors in PH</div>
          </div>

          <div className="why-cell">
            <div className="ic">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="12" cy="12" r="1.2" fill="currentColor" />
              </svg>
            </div>
            <div>
              <h4>
                All of <em>Cebu,</em> one operator.
              </h4>
              <p>
                From the reefs around Lapu-Lapu to the whale sharks in Oslob
                and island hopping across the Visayas — we cover it all,
                including the sardine run at Mundo Island.
              </p>
            </div>
            <div className="meta">Cebu-wide operations</div>
          </div>

          <div className="why-cell">
            <div className="ic">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 12h18" />
                <path d="M12 3v18" />
                <circle cx="12" cy="12" r="9" />
              </svg>
            </div>
            <div>
              <h4>
                Divers from <em>all over</em> the world.
              </h4>
              <p>
                Since opening at Costabella Tropical Beach Resort, we have
                welcomed guests from every continent. The ocean has no borders
                — and neither do we.
              </p>
            </div>
            <div className="meta">Global community of divers</div>
          </div>
        </div>
      </div>
    </section>
  );
}
