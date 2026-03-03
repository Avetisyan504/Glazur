import React, { useEffect, useMemo, useState } from "react";


export default function HeroSlider() {
  const slides = useMemo(
    () => [
      { className: "slide slide-1" },
      { className: "slide slide-2" },
      { className: "slide slide-3" },
    ],
    []
  );

  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 6000); // 6s per slide
    return () => clearInterval(id);
  }, [slides.length]);

  const goTo = (idx) => setActive(idx);

  return (
    <section className="hero">
      {/* Background slides */}
      <div className="hero-bg" aria-hidden="true">
        {slides.map((s, idx) => (
          <div
            key={idx}
            className={`${s.className} ${idx === active ? "is-active" : ""}`}
          />
        ))}
        <div className="hero-overlay" />
      </div>

      {/* Content */}
      <div className="hero-content">
        <div className="hero-badge">• Fresh Daily</div>

        <h1 className="hero-title">
          <span>GlaZur</span> տորթեր ու թխվածքներ՝ հատուկ պահերի համար
        </h1>

        <p className="hero-subtitle">
          Թարմ պատրաստված ամեն օր, նուրբ համերով ու գեղեցիկ ձևավորումներով։
          Պատվիրիր օնլայն՝ առաքումով կամ խանութից վերցնելու տարբերակով։
        </p>

        <div className="hero-actions">
          <a className="btn btn-primary" href="/products">
            Տեսնել տեսականին
          </a>
          <a className="btn btn-secondary" href="/custom-cake">
            Անհատական տորթ պատվիրել
          </a>
        </div>

        {/* <div className="hero-note" role="note">
          ✅ Առաքում Երևանում • ✅ Pickup խանութից • ✅ Նախապես պատվեր՝ ըստ օր/ժամի
        </div> */}

        {/* Dots */}
        <div className="hero-dots" aria-label="Hero slider controls">
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              className={`dot ${idx === active ? "is-active" : ""}`}
              onClick={() => goTo(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
