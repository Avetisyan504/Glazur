import React from "react";

export default function ContactHero() {
  return (
    <section className="contactHero" aria-label="Contact hero">
      <div className="container">
        <div className="contactHeroBox">
          <p className="pill">GlaZur • Contact</p>
          <h1 className="heroTitle">Կապ մեզ հետ</h1>
          <p className="heroSubtitle">
            Հարց ունե՞ս պատվերի, առաքման կամ անհատական տորթի մասին։ Գրիր կամ զանգիր՝
            մենք արագ կպատասխանենք։
          </p>

          <div className="heroActions">
            <a className="btnPrimary" href="tel:+37400000000">
              Զանգել հիմա
            </a>
            <a className="btnGhost" href="#contact-form">
              Գրել հաղորդագրություն
            </a>
          </div>

          <div className="heroBadges" aria-label="Highlights">
            <span className="badge">✅ Առաքում / Pickup</span>
            <span className="badge">✅ Արագ պատասխան</span>
            <span className="badge">✅ Անհատական պատվերներ</span>
          </div>
        </div>
      </div>
    </section>
  );
}
