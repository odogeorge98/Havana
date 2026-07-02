import { SITE, buildWhatsAppGeneralLink } from "../data/site";
import { useReveal } from "../hooks/useReveal";
import "./Contact.css";

// ─── SVG Icons ───
const MapPinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 22s7-7.58 7-12.5A7 7 0 0 0 5 9.5C5 14.42 12 22 12 22Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
    <circle cx="12" cy="9.5" r="2.5" stroke="currentColor" strokeWidth="1.6"/>
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22 16.92V20c0 .53-.21 1.04-.586 1.414A2 2 0 0 1 20 22C10.8 22 2 13.2 2 4c0-.53.21-1.04.586-1.414A2 2 0 0 1 4 2h3.08c.36 0 .7.22.84.56l1.6 3.8c.1.22.1.48-.04.7L7.92 9.62c1.52 3.1 3.96 5.54 7.06 7.06l2.56-1.56c.14-.08.32-.1.5-.06.12.02.24.06.36.1l3.8 1.6c.34.14.56.48.56.84Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
  </svg>
);

const EmailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
  </svg>
);

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
    <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" fill="currentColor"/>
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" fill="currentColor"/>
  </svg>
);

const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" fill="currentColor"/>
  </svg>
);

const ADDRESS = "Border Road Junction, Ikom, Cross River State";
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;

export default function Contact() {
  const revealRef = useReveal<HTMLDivElement>();

  return (
    <div ref={revealRef} className="contact-page">
      {/* ── HERO ── */}
      <section className="contact-hero">
        <div className="container">
          <div className="contact-hero__inner">
            <span className="contact-hero__eyebrow">Get in touch</span>
            <h1 className="contact-hero__title">
              We'd love to <span className="highlight">hear from you</span>
            </h1>
            <p className="contact-hero__desc">
              Questions about a large order, private events, or just want to say hi — reach us any of these ways.
            </p>
            <div className="contact-hero__actions">
              <a href={buildWhatsAppGeneralLink()} target="_blank" rel="noreferrer" className="btn btn-primary">
                Chat on WhatsApp
              </a>
              <a href={`tel:${SITE.phoneDisplay.replace(/\s/g, "")}`} className="btn btn-outline">
                Call us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT GRID ── */}
      <section className="section section--tight contact-grid-section">
        <div className="container">
          <div className="contact-grid">
            {/* Left: Contact details */}
            <div className="contact-card reveal">
              <h2 className="contact-card__title">Contact details</h2>

              <div className="contact-row">
                <span className="contact-row__icon"><MapPinIcon /></span>
                <div>
                  <h4>Address</h4>
                  <p>{ADDRESS}</p>
                  <a href={MAPS_URL} target="_blank" rel="noreferrer" className="contact-row__link">
                    Get directions →
                  </a>
                </div>
              </div>

              <div className="contact-row">
                <span className="contact-row__icon"><PhoneIcon /></span>
                <div>
                  <h4>Phone / WhatsApp</h4>
                  <a href={`tel:${SITE.phoneDisplay.replace(/\s/g, "")}`} className="contact-row__link">
                    {SITE.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="contact-row">
                <span className="contact-row__icon"><EmailIcon /></span>
                <div>
                  <h4>Email</h4>
                  <a href={`mailto:${SITE.email}`} className="contact-row__link">
                    {SITE.email}
                  </a>
                </div>
              </div>

              <div className="contact-row">
                <span className="contact-row__icon"><ClockIcon /></span>
                <div>
                  <h4>Opening hours</h4>
                  {SITE.hours.map((h) => (
                    <p key={h.day} className="contact-row__hours">
                      <span>{h.day}</span>
                      <span>{h.time}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: WhatsApp card */}
            <div className="wa-card reveal">
              <span className="wa-card__eyebrow">Fastest way</span>
              <h2 className="wa-card__title">Message us on WhatsApp</h2>
              <p className="wa-card__desc">
                For orders, reservations, or event enquiries, WhatsApp gets you a reply
                fastest — usually within a few minutes during opening hours.
              </p>
              <a href={buildWhatsAppGeneralLink()} target="_blank" rel="noreferrer" className="btn btn-primary wa-card__btn">
                Chat with us
              </a>
              <div className="wa-card__badge">
                <span className="wa-card__dot" /> Usually replies in 5 min
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MAP ── */}
      <section className="section section--tight map-section">
        <div className="container">
          <div className="map-wrap reveal">
            <iframe
              title="HAVANA location map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12600.876543210987!2d8.715!3d5.9667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwNTgnMDAuMCJOIDjCsDQyJzU0LjAiRQ!5e0!3m2!1sen!2sng!4v1234567890"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="map-overlay">
              <span className="map-overlay__badge">Visit us</span>
              <p className="map-overlay__address">{ADDRESS}</p>
              <a href={MAPS_URL} target="_blank" rel="noreferrer" className="map-overlay__btn">
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── SOCIAL SECTION ── */}
      <section className="section social-section">
        <div className="container">
          <div className="social-inner reveal">
            <span className="eyebrow">Connect with us</span>
            <h2 className="social-title">Follow the flavour</h2>
            <p className="social-desc">
              Stay up to date with new dishes, special events, and behind‑the‑scenes moments.
            </p>
            <div className="social-links">
              <a href={SITE.socials?.instagram || "#"} target="_blank" rel="noreferrer" className="social-link" aria-label="Instagram">
                <InstagramIcon />
                <span>Instagram</span>
              </a>
              <a href={SITE.socials?.facebook || "#"} target="_blank" rel="noreferrer" className="social-link" aria-label="Facebook">
                <FacebookIcon />
                <span>Facebook</span>
              </a>
              <a href={SITE.socials?.twitter || "#"} target="_blank" rel="noreferrer" className="social-link" aria-label="Twitter">
                <TwitterIcon />
                <span>Twitter</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}