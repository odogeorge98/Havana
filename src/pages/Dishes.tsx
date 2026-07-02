import { useMemo, useState } from "react";
import { dishes, categoryLabels, categoryDescriptions } from "../data/dishes";
import type { DishCategory } from "../types";
import DishCard from "../components/DishCard";
import { useReveal } from "../hooks/useReveal";
import "./Dishes.css";

// ─── SVG Icons for categories ───
const AllIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const RestaurantIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 7V3M16 7V3M5 3H19V19C19 20.1046 18.1046 21 17 21H7C5.89543 21 5 20.1046 5 19V3Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 11H10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 15H10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14 11H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14 15H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const LoungeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 22V16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M9 22H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 3H16L14.5 11C14.5 12.0609 14.0786 13.0783 13.3284 13.8284C12.5783 14.5786 11.5609 15 10.5 15C9.43913 15 8.42172 14.5786 7.67157 13.8284C6.92143 13.0783 6.5 12.0609 6.5 11L5 3H8Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M6.5 8C7.5 9 9.5 9 10.5 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const FastFoodIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 4H18M6 4L4 8H20L18 4M6 4V8M18 4V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M4 8H20V10H4V8Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    <path d="M5 10V18C5 19.1046 5.89543 20 7 20H17C18.1046 20 19 19.1046 19 18V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10 14H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const KiddiesIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="8" cy="9" r="2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="16" cy="9" r="2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 15C8 15 10 17 12 17C14 17 16 15 16 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 3V5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 19V21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3 12H5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M19 12H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const filterIcons: Record<string, React.ReactNode> = {
  all: <AllIcon />,
  restaurant: <RestaurantIcon />,
  lounge: <LoungeIcon />,
  fastfood: <FastFoodIcon />,
  kiddies: <KiddiesIcon />,
};

const filters: { key: DishCategory | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "restaurant", label: "Restaurant" },
  { key: "lounge", label: "Lounge" },
  { key: "fastfood", label: "Fast Food" },
  { key: "kiddies", label: "Kiddies Corner" },
];

export default function Dishes() {
  const [active, setActive] = useState<DishCategory | "all">("all");
  const [showModal, setShowModal] = useState(true);
  const revealRef = useReveal<HTMLDivElement>();

  const categoriesToShow: DishCategory[] = useMemo(() => {
    if (active === "all") return ["restaurant", "lounge", "fastfood", "kiddies"];
    return [active];
  }, [active]);

  const dishCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    filters.forEach((f) => {
      if (f.key === "all") {
        counts.all = dishes.length;
      } else {
        counts[f.key] = dishes.filter((d) => d.category === f.key).length;
      }
    });
    return counts;
  }, []);

  return (
    <div ref={revealRef}>
      <section className="page-hero dishes-hero section--tight">
        <div className="container">
          <div className="dishes-hero__content reveal">
            <span className="eyebrow">Our Menu</span>
            <h1>
              Pick a dish, we'll <span className="highlight">take it from there</span>
            </h1>
            <p>
              Every dish opens a WhatsApp chat pre‑filled with your order — just confirm your
              address and we get cooking.
            </p>
            <button className="btn btn-outline how-btn" onClick={() => setShowModal(true)}>
              How it works
            </button>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="filter-bar reveal">
            <div className="filter-bar__scroll">
              {filters.map((f) => (
                <button
                  key={f.key}
                  className={`filter-chip ${active === f.key ? "is-active" : ""}`}
                  onClick={() => setActive(f.key)}
                >
                  <span className="filter-chip__icon">{filterIcons[f.key]}</span>
                  <span className="filter-chip__label">{f.label}</span>
                  <span className="filter-chip__count">{dishCounts[f.key]}</span>
                </button>
              ))}
            </div>
            <div className="filter-bar__underline" />
          </div>

          {categoriesToShow.map((cat, idx) => (
            <div className="category-block" key={cat}>
              <div className="category-block__head reveal" style={{ transitionDelay: `${idx * 0.1}s` }}>
                <h2>
                  <span className="category-block__icon">{filterIcons[cat]}</span>
                  {categoryLabels[cat]}
                </h2>
                <p>{categoryDescriptions[cat]}</p>
              </div>
              <div className="dish-grid-full">
                {dishes.filter((d) => d.category === cat).map((dish, i) => (
                  <div key={dish.id} className="reveal" style={{ transitionDelay: `${i * 60}ms` }}>
                    <DishCard dish={dish} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {showModal && (
        <div className="order-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="order-modal" onClick={(e) => e.stopPropagation()}>
            <button className="order-modal__close" onClick={() => setShowModal(false)}>
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <div className="order-modal__icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.5 10.5L12 15L7.5 10.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="order-modal__title">How ordering works</h3>
            <p className="order-modal__text">
              Tap <span className="highlight-cta">"Send order"</span> on any dish below. It opens WhatsApp with your order already typed out — just add your delivery address and hit send.
            </p>
            <button className="btn btn-primary order-modal__btn" onClick={() => setShowModal(false)}>
              Got it!
            </button>
          </div>
        </div>
      )}
    </div>
  );
}