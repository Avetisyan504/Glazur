import React from "react";

export default function WhyGlazur() {
  const items = [
    {
      title: "Թարմ պատրաստում ամեն օր",
      desc: "Պատրաստում ենք ամեն օր՝ թարմ համի ու որակի համար։",
    },
    {
      title: "Բնական բաղադրիչներ և բարձր որակ",
      desc: "Օգտագործում ենք ընտրված բաղադրիչներ՝ մաքուր համ ու կայուն որակ ապահովելու համար։",
    },
    {
      title: "Ժամանակին պատրաստում և առաքում",
      desc: "Պատվերները պատրաստում ու հասցնում ենք պայմանավորված ժամին՝ առանց ուշացումների։",
    },
    {
      title: "Սիրով ու ուշադրությամբ՝ յուրաքանչյուր պատվերի համար",
      desc: "Յուրաքանչյուր պատվեր պատրաստվում է հոգատարությամբ՝ մանրուքներին ուշադրություն դարձնելով։",
    },
  ];

  return (
    <section className="wg-section" aria-labelledby="wg-title">
      <div className="wg-container">
        <header className="wg-header">
          <h2 className="wg-title" id="wg-title">
            Ինչու են ընտրում GlaZur-ը
          </h2>
          <p className="wg-subtitle">
            Թխվածքներ ու տորթեր՝ պատրաստված որակով, ճիշտ ժամին ու սիրով։
          </p>
        </header>

        <div className="wg-grid">
          {items.map((it, idx) => (
            <article className="wg-card" key={idx}>
              <div className="wg-icon" aria-hidden="true">
                ✓
              </div>
              <h3 className="wg-cardTitle">{it.title}</h3>
              <p className="wg-cardDesc">{it.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
