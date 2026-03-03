// Categories.jsx
import React from "react";
import cardImg1 from "../assets/images/cardImg1.jpg";
import cardImg2 from "../assets/images/cardImg2.jpg";
import cardImg3 from "../assets/images/cardImg3.jpg";
import cardImg4 from "../assets/images/cardImg4.jpg";
import cardImg5 from "../assets/images/cardImg5.jpg";

export default function Categories() {
  const items = [
    {
      title: "Տորթեր",
      desc: "Տոնական, դասական ու շոկոլադային տարբերակներ՝ տարբեր չափերով։",
      href: "/products/cakes",
      icon: "🍰",
      image: cardImg1,
      alt: "GlaZur տորթեր",
    },
    {
      title: "Թխվածքներ",
      desc: "Քաղցր փոքրիկ հաճույքներ՝ սուրճի, թեյի և նվերի համար։",
      href: "/products/pastries",
      icon: "🥐",
      image: cardImg2,
      alt: "GlaZur թխվածքներ",
    },
    {
      title: "Անհատական տորթեր",
      desc: "Քո գաղափարը դարձնում ենք իրական՝ գույն, թեմա, մակագրություն։",
      href: "/custom-cake",
      icon: "🎂",
      image: cardImg3,
      alt: "GlaZur անհատական տորթեր",
    },
    {
      title: "Նվերային հավաքածուներ",
      desc: "Պատրաստի գեղեցիկ փաթեթներ՝ ծննդյան, այցի ու հատուկ օրերի համար։",
      href: "/products/gift-boxes",
      icon: "🎁",
      image: cardImg4,
      alt: "GlaZur նվերային հավաքածուներ",
    },
    {
      title: "Սեզոնային առաջարկներ",
      desc: "Սահմանափակ քանակով նոր համեր՝ ըստ սեզոնի ու հատուկ թեմաների։",
      href: "/products/seasonal",
      icon: "🍓",
      image: cardImg5,
      alt: "GlaZur սեզոնային առաջարկներ",
    },
  ];

  return (
    <section className="categories">
      <div className="categories-inner">
        <header className="categories-header">
          <h2 className="categories-title">Տեսականի</h2>
          <p className="categories-subtitle">
            Ընտրիր պատրաստ տեսականուց կամ պատվիրիր անհատական։
          </p>
        </header>

        <div className="categories-grid">
          {items.map((it) => (
            <article key={it.title} className="cat-card">
              <div
                className="cat-image"
                style={{ backgroundImage: `url(${it.image})` }}
                role="img"
                aria-label={it.alt}
              >
                <div className="cat-image-overlay" />
                <div className="cat-badge" aria-hidden="true">
                  <span className="cat-icon">{it.icon}</span>
                  <span className="cat-badge-text">{it.title}</span>
                </div>
              </div>

              <div className="cat-body">
                <h3 className="cat-title">{it.title}</h3>
                <p className="cat-desc">{it.desc}</p>

                <a className="cat-btn" href={it.href}>
                  Դիտել <span className="cat-arrow">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
