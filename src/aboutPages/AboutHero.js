import React from "react";

import heroImg from "../assets/images/about-hero.jpeg";

export default function AboutHero() {
  return (
    <section className="aboutHero" aria-label="About GlaZur hero">
      <div
        className="aboutHero__bg"
        style={{ backgroundImage: `url(${heroImg})` }}
        role="img"
        aria-label="GlaZur cakes and pastries background"
      />
      <div className="container aboutHero__content">
        <div className="aboutHero__card">
          <p className="badge">GlaZur</p>
          <h1 className="h1">Մեր մասին — GlaZur</h1>
          <p className="lead">
            GlaZur-ը ստեղծվել է մեկ պարզ գաղափարից՝ պատրաստել տորթեր ու թխվածքներ,
            որոնք ոչ միայն համեղ են, այլ նաև գեղեցիկ և հիշվող։ Մենք աշխատում ենք
            թարմ բաղադրիչներով ու մեծ ուշադրությամբ՝ յուրաքանչյուր պատվերի
            մանրուքներին։
          </p>

          <div className="aboutHero__actions">
            <a className="btn btnPrimary" href="/products">
              Տեսնել տեսականին
            </a>
            <a className="btn btnGhost" href="/custom-order">
              Անհատական տորթ պատվիրել
            </a>
          </div>

          <div className="aboutHero__meta">
            <span className="metaItem">✅ Թարմ պատրաստում</span>
            <span className="metaDot">•</span>
            <span className="metaItem">✅ Pickup / Առաքում</span>
            <span className="metaDot">•</span>
            <span className="metaItem">✅ Հատուկ պահերի համար</span>
          </div>
        </div>
      </div>
    </section>
  );
}
