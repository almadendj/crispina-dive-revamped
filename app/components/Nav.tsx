export default function Nav() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="#" className="brand" aria-label="Crispina Dive">
          <span className="brand-mark">C</span>
          <span className="brand-name">
            Crispina <em>Dive</em>
          </span>
        </a>
        <nav className="nav-links">
          <a href="#services">Tours</a>
          <a href="#why">Why us</a>
          <a href="#pricing">Pricing</a>
          <a href="#gallery">Gallery</a>
          <a href="#book">Contact</a>
        </nav>
        <a href="#book" className="nav-cta">
          Book a Dive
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
        </a>
      </div>
    </header>
  );
}
