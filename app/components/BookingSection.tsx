import BookingForm from "./BookingForm";

export default function BookingSection() {
  return (
    <section id="book" className="book">
      <div className="wrap">
        <div className="book-grid">
          <div className="book-info">
            <span className="eyebrow" style={{ color: "var(--mist)" }}>
              Book now
            </span>
            <h2 style={{ marginTop: "18px" }}>
              Tell us when you&apos;re <em>coming.</em>
            </h2>
            <p style={{ marginTop: "20px" }}>
              Drop your dates and we&apos;ll confirm availability within 12
              hours — usually faster. No deposit until you say yes.
            </p>

            <div className="info-list">
              <div className="info-row">
                <div className="ic">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <div className="lbl">Where to find us</div>
                  <div className="val">
                    Pier 3, San Juan, <em>Siquijor</em>
                  </div>
                </div>
              </div>

              <div className="info-row">
                <div className="ic">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
                  </svg>
                </div>
                <div>
                  <div className="lbl">Reach us anytime</div>
                  <div className="val">+63 917 555 0184</div>
                </div>
              </div>

              <div className="info-row">
                <div className="ic">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </div>
                <div>
                  <div className="lbl">Email</div>
                  <div className="val">hello@crispinadive.ph</div>
                </div>
              </div>

              <div className="info-row">
                <div className="ic">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </div>
                <div>
                  <div className="lbl">Open</div>
                  <div className="val">Daily · 06:30 – 19:00 PHT</div>
                </div>
              </div>
            </div>
          </div>

          <BookingForm />
        </div>
      </div>
    </section>
  );
}
