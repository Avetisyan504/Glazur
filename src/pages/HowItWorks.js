import React from "react";


export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Ընտրիր քո սիրածը",
      text: "Տորթ կամ թխվածք, ընտրիր չափն ու քանակը։",
    },
    {
      num: "02",
      title: "Նշիր օրը և տարբերակը",
      text: "Ընտրիր օրը, իսկ հետո՝ առաքում կամ pickup։",
    },
    {
      num: "03",
      title: "Ստացիր ու վայելիր",
      text: "Մենք պատրաստում ենք թարմ ու ճիշտ ժամին։",
    },
  ];

  return (
    <section className="hiw" aria-labelledby="hiw-title">
      <div className="hiw__container">
        <header className="hiw__header">
          <h2 id="hiw-title" className="hiw__title">
            Ինչպես պատվիրել
          </h2>
          <p className="hiw__subtitle">
            3 պարզ քայլ՝ արագ պատվեր և թարմ պատրաստում։
          </p>
        </header>

        <div className="hiw__grid" role="list">
          {steps.map((s) => (
            <article key={s.num} className="hiw__card" role="listitem">
              <div className="hiw__badge" aria-hidden="true">
                {s.num}
              </div>

              <h3 className="hiw__cardTitle">{s.title}</h3>
              <p className="hiw__cardText">{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
