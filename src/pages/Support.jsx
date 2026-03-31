import { useState } from 'react'
import './Support.css'

const faqs = [
  {
    q: 'How do I create my first trip?',
    a: 'Tap the "+" button on the home screen, enter your destination and dates, and Pakd will set up your itinerary template. You can then add activities, flights, and hotels.',
  },
  {
    q: 'Can I share my trip with others?',
    a: 'Yes! Open any trip and invite collaborators by adding them as friend. Everyone can view and edit the itinerary in real time.',
  },
]

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`faq-item${open ? ' faq-item--open' : ''}`}>
      <button className="faq-item__question" onClick={() => setOpen(o => !o)}>
        <span>{q}</span>
        <svg
          className="faq-item__chevron"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {open && <p className="faq-item__answer">{a}</p>}
    </div>
  )
}

export default function Support() {
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState(false)

  const handleSubmit = async e => {
    e.preventDefault()
    const form = e.target
    const data = new FormData(form)
    try {
      const res = await fetch('https://formspree.io/f/xojknoyr', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (res.ok) {
        setSubmitted(true)
        form.reset()
      } else {
        setError(true)
      }
    } catch {
      setError(true)
    }
  }

  return (
    <>
      {/* Page header */}
      <section className="page-hero">
        <div className="container">
          <span className="section-label">Help Center</span>
          <h1 className="section-title">How can we help?</h1>
          <p className="section-sub">
            Browse the FAQ below or send us a message and we'll get back to you within 24 hours.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container support-layout">
          <div>
            <h2 className="support-section-title">Frequently Asked Questions</h2>
            <div className="faq-list">
              {faqs.map(item => (
                <FAQItem key={item.q} q={item.q} a={item.a} />
              ))}
            </div>
          </div>

          {/* Contact form */}
          <div className="contact-card card">
            <h2 className="support-section-title">Contact Us</h2>
            {submitted ? (
              <div className="contact-success">
                <span className="contact-success__icon">✅</span>
                <h3>Message received!</h3>
                <p>We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Describe your issue or question..."
                    required
                  />
                </div>
                {error && (
                  <p className="contact-form__error">Something went wrong. Please try again.</p>
                )}
                <button type="submit" className="btn btn-primary contact-form__submit">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
