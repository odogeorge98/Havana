import { Link } from "react-router-dom";
import { dishes, categoryLabels } from "../data/dishes";
import { SITE } from "../data/site";
import DishCard from "../components/DishCard";
import { useReveal } from "../hooks/useReveal";
import "./Home.css";
import hero from "../assets/images/ceo.jpeg";
import restaurant from "../assets/images/restaurant.png";
import lounge from "../assets/images/lounge.png";
import fast from "../assets/images/hero.png";
import children from "../assets/images/children.png";

const categories: { key: keyof typeof categoryLabels; sub: string; image: string }[] = [
  { key: "restaurant", sub: "Sit-down dining", image: restaurant },
  { key: "lounge", sub: "Small plates, slow nights", image: lounge },
  { key: "fastfood", sub: "Quick & hot", image: fast },
  { key: "kiddies", sub: "For the little ones", image: children },
];

// ✅ Updated contact details
const ADDRESS = "Border Road Junction, Ikom, Cross River State";
const PHONE = "08146264995"; // new WhatsApp & call number
const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;
const telHref = `tel:${PHONE.replace(/[^\d+]/g, "")}`;
const waHref = `https://wa.me/${PHONE.replace(/[^\d+]/g, "")}`;

export default function Home() {
  const revealRef = useReveal<HTMLDivElement>();
  const popular = dishes.filter((d) => d.popular);

  return (
    <div ref={revealRef}>
      {/* HERO */}
      <section className="hero">
        <div className="hero__bg">
          <img src={hero} alt="Signature grilled platter on the table at HAVANA" />
        </div>
        <div className="container hero__content">
          <span className="eyebrow hero__fade" style={{ animationDelay: "0.05s" }}>
            Ikom · Lounge · Restaurant · Fast Food · Kiddies Corner
          </span>
          <h1 className="hero__title hero__fade" style={{ animationDelay: "0.15s" }}>
            Several Ways <em>to eat well</em>.
          </h1>
          <p className="hero__desc hero__fade" style={{ animationDelay: "0.25s" }}>
            From date-night plates to a five-minute suya wrap, from a slow evening in the
            lounge to a smile-shaped plate for the kids — pick your dish and we'll get it to you.
          </p>
          <div className="hero__actions hero__fade" style={{ animationDelay: "0.35s" }}>
            <Link to="/dishes" className="btn btn-primary">See the Dishes</Link>
            <Link to="/about" className="btn btn-on-dark">Our Story</Link>
          </div>
          <div className="hero__categories hero__fade" style={{ animationDelay: "0.45s" }}>
            {categories.map((c) => (
              <span key={c.key} className="hero__category-chip">{categoryLabels[c.key]}</span>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR DISHES */}
      <section className="section section--ash">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Guest favourites</span>
            <h2>What people keep ordering</h2>
            <p>Tap "Send order" on any dish and it opens straight into WhatsApp, pre-filled and ready to send.</p>
          </div>
          <div className="dish-grid">
            {popular.map((d) => (
              <DishCard key={d.id} dish={d} />
            ))}
          </div>
          <div style={{ marginTop: "3rem", textAlign: "center" }}>
            <Link to="/dishes" className="btn btn-outline">View Full Menu</Link>
          </div>
        </div>
      </section>

      {/* AREAS */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Four spaces</span>
            <h2>Pick the space that fits your mood</h2>
            <p>Every corner of HAVANA is built around one idea: everyone at the table should have a reason to come back.</p>
          </div>
          <div className="category-grid">
            {categories.map((c, i) => (
              <Link
                to="/dishes"
                key={c.key}
                className="category-card reveal"
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <img src={c.image} alt={`${categoryLabels[c.key]} area at HAVANA`} loading="lazy" />
                <div className="category-card__label">
                  <span className="category-card__title">{categoryLabels[c.key]}</span>
                  <span className="category-card__sub">{c.sub}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* OWNER SPEECH */}
      <section className="section section--dark">
        <div className="container owner-strip">
          <div className="owner-strip__image reveal">
            <img src={hero} alt={`${SITE.owner.name}, ${SITE.owner.role} of HAVANA`} />
          </div>
          <div className="reveal">
            <span className="eyebrow">A word from the founder</span>
            <p className="owner-strip__quote" style={{ marginTop: "1.5rem" }}>
              "{SITE.owner.quote}"
            </p>
            <p className="owner-strip__name">
              {SITE.owner.name}
              <span className="owner-strip__role">{SITE.owner.role}</span>
            </p>
          </div>
        </div>
      </section>

      {/* CTA BANNER — now using the new WhatsApp number */}
      <section className="cta-banner">
        <div className="cta-banner__glow" aria-hidden="true" />
        <div className="container cta-banner__content reveal">
          <span className="eyebrow">Hungry now?</span>
          <h2>Your table — or your order — is one tap away.</h2>
          <p>No calling around, no waiting on hold. Pick a dish, send it on WhatsApp, and we'll take it from there.</p>
          <div className="cta-actions">
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Order on WhatsApp
            </a>
            <a href={telHref} className="btn btn-on-dark">Call HAVANA</a>
          </div>
        </div>
      </section>

      {/* VISIT INFO — updated phone number */}
      <section className="section visit-section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Visit us</span>
            <h2>Everything you need to find your table</h2>
          </div>

          <div className="visit-grid">
            <a
              href={mapsHref}
              target="_blank"
              rel="noreferrer"
              className="visit-card reveal"
              style={{ transitionDelay: "0s" }}
            >
              <span className="visit-card__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 22s7-7.58 7-12.5A7 7 0 0 0 5 9.5C5 14.42 12 22 12 22Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                  <circle cx="12" cy="9.5" r="2.5" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </span>
              <div>
                <h4>Find us</h4>
                <p>{ADDRESS}</p>
                <span className="visit-card__link">Get directions →</span>
              </div>
            </a>

            <a href={telHref} className="visit-card reveal" style={{ transitionDelay: "0.08s" }}>
              <span className="visit-card__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.7 21 3 13.3 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1L6.6 10.8Z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <div>
                <h4>Call or WhatsApp</h4>
                <p>{PHONE}</p> {/* ✅ updated phone number */}
                <span className="visit-card__link">Tap to call →</span>
              </div>
            </a>

            <div className="visit-card visit-card--static reveal" style={{ transitionDelay: "0.16s" }}>
              <span className="visit-card__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M12 7.5V12l3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <h4>Open today</h4>
                <p>{SITE.hours[0].time}</p>
                <span className="visit-card__badge">
                  <span className="visit-card__dot" /> Open now
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}