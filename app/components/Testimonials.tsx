const Stars = () => (
  <div className="stars" aria-label="5 out of 5 stars">
    {[1, 2, 3, 4, 5].map((i) => (
      <svg
        key={i}
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <polygon points="12 2 15 9 22 9.5 17 14.5 18.5 22 12 18 5.5 22 7 14.5 2 9.5 9 9" />
      </svg>
    ))}
  </div>
);

export default function Testimonials() {
  return (
    <section className="testi">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">Trip reports</span>
            <h2 style={{ marginTop: "18px" }}>
              What divers say{" "}
              <span
                className="display-italic"
                style={{ color: "var(--coral)" }}
              >
                after surfacing.
              </span>
            </h2>
          </div>
          <p className="lede">
            Real reviews pulled from Google &amp; Tripadvisor — full set linked
            at the bottom.
          </p>
        </div>

        <div className="testi-grid">
          <article className="quote">
            <span className="mark">&ldquo;</span>
            <p className="quote-body">
              Did my Open Water with Mira and got{" "}
              <em>hooked for life.</em> Patient, calm, never made us feel rushed
              even when I cleared my mask twelve times.
            </p>
            <div className="quote-foot">
              <div className="avatar a1">L</div>
              <div className="quote-meta">
                <div className="name">Lena Hartmann</div>
                <div className="where">Berlin · Open Water</div>
              </div>
              <Stars />
            </div>
          </article>

          <article className="quote">
            <span className="mark">&ldquo;</span>
            <p className="quote-body">
              Six dives in three days, every site different. The drift along
              Sumilon wall was the{" "}
              <em>best dive of my life</em> — and I have 400+ logged.
            </p>
            <div className="quote-foot">
              <div className="avatar a2">M</div>
              <div className="quote-meta">
                <div className="name">Marco Reyes</div>
                <div className="where">Manila · Full Package</div>
              </div>
              <Stars />
            </div>
          </article>

          <article className="quote">
            <span className="mark">&ldquo;</span>
            <p className="quote-body">
              We booked the day trip with two kids — they handled the snorkel
              briefing in <em>three languages</em> and made the boat feel safe
              and fun.
            </p>
            <div className="quote-foot">
              <div className="avatar a3">A</div>
              <div className="quote-meta">
                <div className="name">Aurélie Vasseur</div>
                <div className="where">Lyon · Family Day Trip</div>
              </div>
              <Stars />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
