import React from "react";

export default function ContactCards() {
  return (
    <section className="contactSection" aria-label="Contact cards">
      <div className="container">
        <div className="sectionHeader">
          <h2 className="sectionTitle">Կոնտակտային տվյալներ</h2>
          <p className="sectionSubtitle">
            Կարճ ու հստակ՝ զանգի, այցի և ժամերի համար։
          </p>
        </div>

        <div className="contactCardsGrid">
          <div className="infoCard">
            <div className="infoIcon" aria-hidden="true">📞</div>
            <h3 className="infoTitle">Հեռախոս</h3>
            <p className="infoText">Զանգիր կամ գրիր՝ պատվերի համար</p>
            <a className="infoLink" href="tel:+37400000000">+374 XX XX XX XX</a>
          </div>

          <div className="infoCard">
            <div className="infoIcon" aria-hidden="true">📍</div>
            <h3 className="infoTitle">Հասցե</h3>
            <p className="infoText">Մոտեցիր մեզ խանութ</p>
            <p className="infoStrong">(Քո հասցեն՝ այստեղ)</p>
          </div>

          <div className="infoCard">
            <div className="infoIcon" aria-hidden="true">🕒</div>
            <h3 className="infoTitle">Աշխատանքային ժամեր</h3>
            <p className="infoText">Երկ–Շաբ՝ 10:00–20:00</p>
            <p className="infoText">Կիր՝ 10:00–18:00</p>
          </div>
        </div>
      </div>
    </section>
  );
}
