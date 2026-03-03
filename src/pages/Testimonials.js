import React from "react";

const testimonials = [
  {
    text: "Տորթը շատ նուրբ էր, իսկ ձևավորումը՝ իդեալական։ Հաստատ նորից կպատվիրենք։",
    name: "Անի Մ.",
    meta: "Երևան",
  },
  {
    text: "Արագ պատասխանեցին, ճիշտ ժամանակին բերեցին, ու ամեն ինչ թարմ էր։",
    name: "Լիլիթ Ս.",
    meta: "Առաքում",
  },
  {
    text: "Անհատական պատվերս ստացվեց հենց այնպես, ինչպես նկարագրել էի։",
    name: "Մարիամ Հ.",
    meta: "Անհատական տորթ",
  },
];

export default function Testimonials() {
  return (
    <section className="tst" aria-labelledby="tst-title">
      <div className="tst__container">
        <header className="tst__header">
          <h2 id="tst-title" className="tst__title">
            Մեր հաճախորդների կարծիքները
          </h2>
          <p className="tst__subtitle">
            Ի՞նչ են ասում մեր մասին։ Ահա մի քանի իրական կարծիք՝ մեր սիրելի հաճախորդներից։
          </p>
        </header>

        <div className="tst__grid">
          {testimonials.map((item, idx) => (
            <article className="tst__card" key={idx}>
              <div className="tst__quoteMark" aria-hidden="true">
                “
              </div>

              <p className="tst__text">{item.text}</p>

              <div className="tst__footer">
                <div className="tst__avatar" aria-hidden="true">
                  {item.name.charAt(0)}
                </div>
                <div className="tst__who">
                  <div className="tst__name">{item.name}</div>
                  <div className="tst__meta">{item.meta}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
