import React from "react";
import offeringsImg from "../assets/images/OFFERS.jpg";

const items = [
  {
    title: "Տորթեր",
    text: "Դասական, շոկոլադային, մրգային, կրեմային, տարբեր չափերով։",
  },
  {
    title: "Թխվածքներ",
    text: "Փոքր քաղցրներ՝ սուրճի, թեյի և նվերի համար։",
  },
  {
    title: "Անհատական տորթեր",
    text: "Թեմատիկ, հատուկ ձևավորումներով, մակագրությամբ ու քո գաղափարով։",
  },
];

export default function AboutOfferings() {
  return (
    <section className="section">
      <div className="container grid2">
        <div className="contentCard">
          <h2 className="h2">Մեր տեսականին</h2>
          <p className="p">
            Մեր յուրաքանչյուր կատեգորիան ստեղծված է՝ տարբեր պահերի ու տարբեր ճաշակների
            համար։ Ընտրիր դասականը կամ պատվիրիր բացառիկ տարբերակ։
          </p>

          <div className="list">
            {items.map((x) => (
              <div className="listItem" key={x.title}>
                <div className="listItem__dot" aria-hidden="true" />
                <div>
                  <h3 className="h3">{x.title}</h3>
                  <p className="p">{x.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="actionsRow">
            <a className="btn btnPrimary" href="/products">
              Տեսնել տեսականին
            </a>
          </div>
        </div>

        <div className="mediaCard">
          <img className="mediaCard__img" src={offeringsImg} alt="Cakes and pastries"/>
        </div>
      </div>
    </section>
  );
}
