export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <div className="brand">
              <span className="brand-mark">C</span>
              <span className="brand-name" style={{ color: "var(--cream)" }}>
                Crispina <em>Dive</em>
              </span>
            </div>
            <p>
              Founded in 1981 at Costabella Tropical Beach Resort, Lapu-Lapu
              City, Cebu. What began as Crispina Aquatics, then ACDP, is now
              Crispina Dive — still run by Danilo &amp; Doris Almaden, the
              first couple PADI instructors in the Philippines.
            </p>
            <div className="socials" aria-label="Social media">
              <a href="#" aria-label="Instagram">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r=".5" fill="currentColor" />
                </svg>
              </a>
              <a href="#" aria-label="Facebook">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="#" aria-label="YouTube">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="5" width="20" height="14" rx="3" />
                  <polygon points="10 9 16 12 10 15" fill="currentColor" />
                </svg>
              </a>
              <a href="#" aria-label="WhatsApp">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="foot-col">
            <h5>Tours</h5>
            <ul>
              <li>
                <a href="#services">Island hopping</a>
              </li>
              <li>
                <a href="#services">Diving packages</a>
              </li>
              <li>
                <a href="#services">Oslob whale sharks</a>
              </li>
              <li>
                <a href="#services">Open Water cert</a>
              </li>
            </ul>
          </div>

          <div className="foot-col">
            <h5>Islands</h5>
            <ul>
              <li>
                <a href="#services">San Vicente</a>
              </li>
              <li>
                <a href="#services">Caohagan</a>
              </li>
              <li>
                <a href="#services">Hilutungan</a>
              </li>
              <li>
                <a href="#services">Nalusuan &amp; Sulpa</a>
              </li>
            </ul>
          </div>

          <div className="foot-col">
            <h5>About</h5>
            <ul>
              <li>
                <a href="#why">Our story</a>
              </li>
              <li>
                <a href="#why">Danilo &amp; Doris</a>
              </li>
              <li>
                <a href="#book">Book now</a>
              </li>
              <li>
                <a href="#pricing">Pricing</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="foot-bottom">
          <div>© 2026 Crispina Dive · Lapu-Lapu City, Cebu, PH</div>
          <div>Est. 1981 · PADI Certified · Costabella Tropical Beach Resort</div>
        </div>
      </div>
    </footer>
  );
}
