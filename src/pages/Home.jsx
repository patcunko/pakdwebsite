import logo from '../assets/pakd.png'
import './Home.css'

const features = [
  {
    icon: '✈️',
    title: 'Flight & Hotel Tracking',
    desc: 'Keep all your bookings in one place.',
  },
  {
    icon: '🌍',
    title: 'Destination Discovery',
    desc: 'Explore nearby attractions, restaurants, and hidden gems.',
  },
  {
    icon: '👥',
    title: 'Group Travel',
    desc: 'Collaborate on plans with friends and family. Everyone stays in the loop.',
  },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__content">
            <span className="section-label">Travel Planning App</span>
            <h1 className="hero__title">
              Plan your next<br />
              <span className="hero__accent">adventure</span> with Pakd
            </h1>
            <p className="hero__sub">
              Pakd brings all your travel needs together — itineraries, bookings,
              budgets, and group coordination — in one beautifully simple app.
            </p>
            <div className="hero__actions">
              <a
                href="https://apps.apple.com"
                className="btn btn-primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                Download on App Store
              </a>
              <a href="/support" className="btn btn-outline">Learn More</a>
            </div>
          </div>
          <div className="hero__visual">
            <div className="hero__phone-mockup">
              <img src={logo} alt="Pakd app" className="hero__app-icon" />
              <p className="hero__app-label">Pakd</p>
              <p className="hero__app-sub">Travel Planning</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section features">
        <div className="container">
          <div className="features__header">
            <span className="section-label">Features</span>
            <h2 className="section-title">Everything you need to travel better</h2>
            <p className="section-sub">
              From first idea to final destination, Pakd has every tool you need for a stress-free trip.
            </p>
          </div>
          <div className="features__grid">
            {features.map((f) => (
              <div key={f.title} className="card feature-card">
                <span className="feature-card__icon">{f.icon}</span>
                <h3 className="feature-card__title">{f.title}</h3>
                <p className="feature-card__desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="container cta-banner__inner">
          <div>
            <h2 className="cta-banner__title">Ready to start your next trip?</h2>
            <p className="cta-banner__sub">Download Pakd free on the App Store today.</p>
          </div>
          <a
            href="https://apps.apple.com"
            className="btn btn-primary cta-banner__btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get Pakd Free
          </a>
        </div>
      </section>
    </>
  )
}
