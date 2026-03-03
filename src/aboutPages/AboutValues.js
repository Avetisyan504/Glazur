import React from "react";
import valuesImg from "../assets/images/values.jpeg";

const values = [
  {
    title: "Թարմ պատրաստում",
    text: "Մենք չենք պահում “երկար կյանքով” պատրաստի արտադրանք․ պատրաստում ենք թարմ։",
  },
  {
    title: "Բարձր որակ",
    text: "Լավ բաղադրիչներ, ճիշտ համադրություններ, ճշգրիտ տեխնիկա։",
  },
  {
    title: "Գեղեցիկ ձևավորում",
    text: "Տորթը պետք է լինի նաև տեսարան։",
  },
  {
    title: "Պատասխանատվություն",
    text: "Ժամկետ, չափ, պատվերի մանրամասներ՝ ամեն ինչ վերահսկված։",
  },
  {
    title: "Հաճախորդի փորձ",
    text: "Արագ կապ, հստակ պայմաններ, հեշտ պատվեր։",
  },
];

export default function AboutValues() {
  return (
    <section className="section sectionTint">
      <div className="container">
        <div className="sectionHead">
          <h2 className="h2">Ինչն է մեզ համար կարևոր</h2>
          <p className="p subtle">
            Մենք կառուցում ենք վստահություն՝ որակի, թարմության և սպասարկման վրա։
          </p>
        </div>

        <div className="valuesWrap">
          <div className="valuesGrid">
            {values.map((v) => (
              <div className="card" key={v.title}>
                <div className="card__icon">✦</div>
                <h3 className="h3">{v.title}</h3>
                <p className="p">{v.text}</p>
              </div>
            ))}
          </div>

          <div className="mediaCard mediaCard--tall">
            <img className="mediaCard__img" src={valuesImg} alt="Dessert presentation" />
          </div>
        </div>
      </div>
    </section>
  );
}
