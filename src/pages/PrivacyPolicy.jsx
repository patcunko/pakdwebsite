import { Link } from 'react-router-dom'
import './PrivacyPolicy.css'

export default function PrivacyPolicy() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">Legal</span>
          <h1 className="section-title">Privacy Policy for Pakd</h1>
          <p className="section-sub">Effective Date: March 2026</p>
        </div>
      </section>

      <section className="section">
        <div className="container privacy-layout">
          {/* TOC */}
          <aside className="privacy-toc">
            <h3>Contents</h3>
            <ol>
              <li><a href="#information-we-collect">Information We Collect</a></li>
              <li><a href="#how-we-use">How We Use Your Information</a></li>
              <li><a href="#sharing">Sharing Your Information</a></li>
              <li><a href="#security">Security</a></li>
              <li><a href="#your-choices">Your Choices</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ol>
          </aside>

          {/* Policy body */}
          <article className="privacy-body">
            <p className="privacy-intro">
              Pakd ("we", "our", or "us") values your privacy. This Privacy Policy explains how
              we collect, use, and protect information when you use our app.
            </p>

            <section id="information-we-collect" className="policy-section">
              <h2>1. Information We Collect</h2>

              <h3>Location Data</h3>
              <ul>
                <li>Pakd may collect your location while the app is in use to show nearby restaurants, hotels, tourist attractions, and gas stations.</li>
                <li>Location data is used only within the app to provide relevant suggestions and map-based features.</li>
              </ul>

              <h3>Trip Data &amp; Notes</h3>
              <ul>
                <li>Information you enter in the app, such as trip details, activities, and notes, is stored to help you organize and collaborate with others.</li>
              </ul>

              <h3>Optional Information</h3>
              <ul>
                <li>Any data you choose to share when collaborating with friends within Pakd.</li>
              </ul>
            </section>

            <section id="how-we-use" className="policy-section">
              <h2>2. How We Use Your Information</h2>
              <ul>
                <li>To provide and improve trip planning features.</li>
                <li>To display nearby points of interest on maps.</li>
                <li>To allow collaboration between users on shared trips.</li>
                <li>To communicate with you about updates, support, or changes to the app (if you opt-in).</li>
              </ul>
            </section>

            <section id="sharing" className="policy-section">
              <h2>3. Sharing Your Information</h2>
              <ul>
                <li>We <strong>do not sell your personal information</strong> to third parties.</li>
                <li>Data may be stored securely on our servers to enable collaboration features.</li>
                <li>Aggregate, non-identifiable data may be used to improve app functionality.</li>
              </ul>
            </section>

            <section id="security" className="policy-section">
              <h2>4. Security</h2>
              <ul>
                <li>We implement reasonable technical and administrative safeguards to protect your information.</li>
                <li>No method of transmission or storage is 100% secure; we cannot guarantee absolute security.</li>
              </ul>
            </section>

            <section id="your-choices" className="policy-section">
              <h2>5. Your Choices</h2>
              <ul>
                <li>You can choose whether to allow location access.</li>
                <li>You can delete your trip data within the app at any time.</li>
              </ul>
            </section>

            <section id="contact" className="policy-section">
              <h2>6. Contact Us</h2>
              <p>
                If you have questions about this Privacy Policy or how your information is used,
                please contact us:
              </p>
              <div className="privacy-contact-block">
                <Link to="/support" className="btn btn-primary">
                  Contact Support
                </Link>
              </div>
            </section>

            <p className="privacy-consent">
              By using Pakd, you consent to the practices described in this Privacy Policy.
            </p>
          </article>
        </div>
      </section>
    </>
  )
}
