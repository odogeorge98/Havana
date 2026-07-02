import { Link } from "react-router-dom";
import { SITE } from "../data/site";
import { useReveal } from "../hooks/useReveal";
import "./About.css";
import interior from "../assets/images/interior.png";
import ceo from "../assets/images/ceo.jpeg";

const values = [
  {
    num: "01",
    title: "Cooked fresh, always",
    desc: "Nothing pre-made sits waiting. Your order goes into the pot after you place it.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M12 21c3.6 0 6.5-2.6 6.5-6.4 0-3-2-5.1-3.3-7.1-.3-.5-1-.4-1.2.1-.4 1.1-.2 2.4-1.2 2.4-1.3 0-1-2.7-1-3.9 0-.6-.6-.9-1-.5C8.4 7.6 6 10.4 6 14.1 6 17.9 8.4 21 12 21Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Every space, one standard",
    desc: "The kiddies portion gets the same care as the lounge platter.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3.5" y="3.5" width="7" height="7" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
        <rect x="13.5" y="3.5" width="7" height="7" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
        <rect x="3.5" y="13.5" width="7" height="7" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
        <rect x="13.5" y="13.5" width="7" height="7" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Real people, real service",
    desc: "You'll speak to a real person on WhatsApp — not a bot, not a script.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M20 11.5a7.5 7.5 0 0 1-10.9 6.7L4 19l1-4.6A7.5 7.5 0 1 1 20 11.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="9" cy="11.5" r="0.9" fill="currentColor" />
        <circle cx="12.5" cy="11.5" r="0.9" fill="currentColor" />
        <circle cx="16" cy="11.5" r="0.9" fill="currentColor" />
      </svg>
    ),
  },
];

const timeline = [
  {
    year: "2016",
    title: "Four plastic chairs",
    desc: "Started as a single gas cooker and a small stall in Ikom.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 21c4-2 6-5.5 6-9a6 6 0 1 0-12 0c0 3.5 2 7 6 9Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M12 15v-4M12 11c0-1.5-1-2-1-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    year: "2019",
    title: "First dining hall",
    desc: "Opened our doors as a full restaurant with a proper kitchen.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 10.5 12 4l8 6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5.5 9.5V20h13V9.5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M10 20v-5h4v5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    year: "2022",
    title: "The lounge & kiddies corner",
    desc: "Expanded to serve slow evenings and young families.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 15v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M3.5 15h17v2a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 17v-2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="8" cy="8" r="1.6" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    year: "2026",
    title: "Delivery, simplified",
    desc: "Order any dish straight to WhatsApp — no apps, no stress.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M21 3 3 10.5l7 2.5 2.5 7L21 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M12.5 13 21 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function About() {
  const revealRef = useReveal<HTMLDivElement>();

  return (
    <div ref={revealRef}>
      {/* HERO */}
      <section className="page-hero section--tight about-hero-section">
        <div className="about-hero-section__glow" aria-hidden="true" />
        <div className="container about-hero">
          <div className="about-hero__image reveal">
            <img src={interior} alt="Ember & Ash dining hall interior" />
            {/* <span className="about-hero__badge">Est. {timeline[0].year}</span> */}
          </div>
          <div className="about-hero__text reveal">
            <span className="eyebrow">Our Story</span>
            <h1 style={{ marginTop: "0.75rem" }}>Built one table at a time</h1>
            <p>
              HAVANA started as a single gas cooker and four plastic chairs on a quiet
              street in Ikom. What kept people coming back wasn't the seating — it was the food,
              cooked the same way every single time, whether it was for two guests or two hundred.
            </p>
            <p>
              Today we run four spaces under one roof: a full restaurant, a lounge for slow
              evenings, a fast food counter for the in-and-out crowd, and a kiddies corner built
              for the smallest guests. Different rooms, same kitchen, same standard.
            </p>
            <Link to="/dishes" className="btn btn-primary about-hero__cta">See the Dishes</Link>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section">
        <div className="container">
          <div className="section-head section-head--center reveal" style={{ margin: "0 auto var(--space-lg)" }}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>What we stand for</span>
            <h2>Three things we don't compromise on</h2>
          </div>
          <div className="values-grid">
            {values.map((v, i) => (
              <div className="value-card reveal" key={v.num} style={{ transitionDelay: `${i * 0.1}s` }}>
                <span className="value-card__icon">{v.icon}</span>
                <span className="value-card__num">{v.num}</span>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OWNER */}
      <section className="section section--ash">
        <div className="container owner-full">
          <div className="owner-full__image reveal">
            <img src={ceo} alt={SITE.owner.name} />
            <span className="owner-full__tag">Founder</span>
          </div>
          <div className="reveal">
            <span className="eyebrow">In her words</span>
            <p className="owner-full__quote" style={{ marginTop: "1.25rem" }}>
              <span className="owner-full__mark" aria-hidden="true">&ldquo;</span>
              {SITE.owner.quote}
            </p>
            <div className="owner-full__signature">
              <img src={ceo} alt={SITE.owner.name} />
              <div>
                <h4>{SITE.owner.name}</h4>
                <span>{SITE.owner.role}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">How we got here</span>
            <h2>A decade, roughly</h2>
          </div>
          <div className="timeline">
            <span className="timeline__rail" aria-hidden="true" />
            {timeline.map((t, i) => (
              <div className="timeline-item reveal" key={t.year} style={{ transitionDelay: `${i * 0.12}s` }}>
                <span className="timeline-item__node">{t.icon}</span>
                <span className="timeline-item__year">{t.year}</span>
                <h4>{t.title}</h4>
                <p>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="about-cta">
        <div className="container about-cta__content reveal">
          <h2>Come taste ten years of getting it right.</h2>
          <Link to="/dishes" className="btn btn-primary">See the Dishes</Link>
        </div>
      </section>
    </div>
  );
}
