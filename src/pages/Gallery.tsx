import { useCallback, useEffect, useRef, useState } from "react";
import { galleryImages } from "../data/gallery";
import { useReveal } from "../hooks/useReveal";
import "./Gallery.css";

const AUTOPLAY_MS = 5200;
const SWIPE_THRESHOLD = 50;

export default function Gallery() {
  const revealRef = useReveal<HTMLDivElement>();
  const total = galleryImages.length;

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchStartX = useRef<number | null>(null);

  const active = galleryImages[index];

  const goTo = useCallback((next: number) => setIndex((next + total) % total), [total]);
  const goNext = useCallback(() => goTo(index + 1), [goTo, index]);
  const goPrev = useCallback(() => goTo(index - 1), [goTo, index]);

  // Autoplay
  useEffect(() => {
    if (paused || lightboxOpen) return;
    timerRef.current = setTimeout(goNext, AUTOPLAY_MS);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [index, paused, lightboxOpen, goNext]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev]);

  // Touch swipe
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setPaused(true);
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (diff > SWIPE_THRESHOLD) goPrev();
    else if (diff < -SWIPE_THRESHOLD) goNext();
    touchStartX.current = null;
    setPaused(false);
  };

  return (
    <div ref={revealRef}>
      {/* Hero */}
      <section className="page-hero gallery-hero section--tight">
        <div className="container gallery-hero__content">
          <span className="eyebrow">Take a look around</span>
          <h1>
            Every corner of <span className="highlight">Havanna Kitchen</span>
          </h1>
          <p>The restaurant hall, the lounge, the kiddies corner, and the kitchen that keeps it all running.</p>
        </div>
      </section>

      {/* Cinema viewer — full-bleed, one image at a time */}
      <section
        className="cinema-section"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="cinema-section__progress container">
          {galleryImages.map((img, i) => (
            <span key={img.id} className="cinema-section__track">
              <span
                className={`cinema-section__fill ${
                  i === index ? "is-active" : i < index ? "is-done" : ""
                }`}
                style={i === index && !paused ? { animationDuration: `${AUTOPLAY_MS}ms` } : undefined}
              />
            </span>
          ))}
        </div>

        <div className="cinema" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <div key={active.id} className="cinema__stage">
            <div className="cinema__backdrop" style={{ backgroundImage: `url(${active.src})` }} />
            <div className="cinema__vignette" />
            <img
              className="cinema__image"
              src={active.src}
              alt={active.alt}
              onClick={() => setLightboxOpen(true)}
            />
          </div>

          <button className="cinema__arrow cinema__arrow--prev" onClick={goPrev} aria-label="Previous image">
            <svg viewBox="0 0 24 24" fill="none"><path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          <button className="cinema__arrow cinema__arrow--next" onClick={goNext} aria-label="Next image">
            <svg viewBox="0 0 24 24" fill="none"><path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>

          <button className="cinema__expand" onClick={() => setLightboxOpen(true)} aria-label="View fullscreen">
            <svg viewBox="0 0 24 24" fill="none"><path d="M9 4H4v5M15 4h5v5M4 15v5h5M20 15v5h-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>

          <div key={`caption-${active.id}`} className="cinema__caption container">
            <span className="cinema__caption-tag">{active.area}</span>
            <h2 className="cinema__caption-title">{active.alt}</h2>
            <span className="cinema__caption-count">{String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
          </div>
        </div>

        {/* Thumbnail filmstrip */}
        <div className="cinema-strip container" role="tablist" aria-label="Gallery thumbnails">
          {galleryImages.map((img, i) => (
            <button
              key={img.id}
              role="tab"
              aria-selected={i === index}
              className={`cinema-strip__thumb ${i === index ? "is-active" : ""}`}
              onClick={() => goTo(i)}
            >
              <img src={img.src} alt="" loading="lazy" />
              <span className="cinema-strip__thumb-tag">{img.area}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Fullscreen lightbox */}
      {lightboxOpen && (
        <div className="lightbox" onClick={() => setLightboxOpen(false)}>
          <button className="lightbox__close" onClick={() => setLightboxOpen(false)} aria-label="Close">
            <svg viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
          <button className="lightbox__nav lightbox__nav--prev" onClick={(e) => { e.stopPropagation(); goPrev(); }} aria-label="Previous image">‹</button>

          <div className="lightbox__content" onClick={(e) => e.stopPropagation()}>
            <img key={active.id} src={active.src} alt={active.alt} />
            <p className="lightbox__caption">
              <span className="lightbox__area">{active.area}</span> — {active.alt}
            </p>
          </div>

          <button className="lightbox__nav lightbox__nav--next" onClick={(e) => { e.stopPropagation(); goNext(); }} aria-label="Next image">›</button>
        </div>
      )}
    </div>
  );
}