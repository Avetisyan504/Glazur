import React from "react";

export default function DeliveryPayment() {
  const updatedAt = "Փետրվար 4, 2026";
  const brand = "GlaZur";

  return (
    <main className="dp">
      <header className="dp__hero" role="banner">
        <div className="dp__container">
          <p className="dp__kicker">Օգտակար տեղեկատվություն</p>
          <h1 className="dp__title">Առաքում և Վճարում</h1>
          <p className="dp__meta">
            Վերջին թարմացում՝ <strong>{updatedAt}</strong>
          </p>

          <div className="dp__notice" role="note">
            <p>
              Այս էջում ներկայացված են <strong>{brand}</strong>-ի առաքման,
              ինքնաառաքման (pickup) և վճարման պայմանները։ Պատվեր կատարելիս
              խնդրում ենք ուշադիր ծանոթանալ կանոններին։
            </p>
          </div>
        </div>
      </header>

      <section className="dp__body">
        <div className="dp__container dp__grid">
          <aside className="dp__toc" aria-label="Բովանդակություն">
            <h2 className="dp__tocTitle">Բովանդակություն</h2>
            <nav>
              <a className="dp__tocLink" href="#zones">
                1. Առաքման տարածքներ
              </a>
              <a className="dp__tocLink" href="#time">
                2. Ժամկետներ և ժամային միջակայք
              </a>
              <a className="dp__tocLink" href="#fees">
                3. Առաքման արժեք
              </a>
              <a className="dp__tocLink" href="#pickup">
                4. Pickup՝ խանութից վերցնել
              </a>
              <a className="dp__tocLink" href="#requirements">
                5. Առաքման պայմաններ (ստանալու պահին)
              </a>
              <a className="dp__tocLink" href="#payment">
                6. Վճարման եղանակներ
              </a>
              <a className="dp__tocLink" href="#invoices">
                7. Հաշվարկ/չեկ
              </a>
              <a className="dp__tocLink" href="#issues">
                8. Խնդիրներ և ուշացումներ
              </a>
              <a className="dp__tocLink" href="#contact">
                9. Կապ
              </a>
            </nav>
          </aside>

          <article className="dp__content">
            <section id="zones" className="dp__section">
              <h2>1. Առաքման տարածքներ</h2>
              <p>
                {brand}-ը ներկայումս իրականացնում է առաքում Հայաստանի տարածքում՝
                հիմնականում <strong>Երևանում</strong> և որոշ դեպքերում՝ Երևանի
                մերձակա համայնքներում (պայմանավորվածության դեպքում)։
              </p>
              <div className="dp__callout">
                <strong>Նշում․</strong> Եթե ձեր հասցեն գտնվում է առաքման հիմնական
                գոտուց դուրս, կարող ենք առաջարկել առաքում հավելավճարով կամ Pickup
                տարբերակ։
              </div>
            </section>

            <section id="time" className="dp__section">
              <h2>2. Ժամկետներ և ժամային միջակայք</h2>
              <ul>
                <li>
                  Պատվերը կարող եք կատարել նախապես՝ ընտրելով ձեր ցանկալի օրը։
                </li>
                <li>
                  Առաքումը կատարվում է ձեր ընտրած ժամային միջակայքում (եթե
                  հասանելի է)։
                </li>
                <li>
                  Անհատական տորթերի համար կարող է պահանջվել ավելի երկար
                  նախապատրաստական ժամանակ (կախված դիզայնից/ծավալից)։
                </li>
              </ul>
              <p className="dp__muted">
                Խորհուրդ․ Տոնական օրերին (օր․՝ Նոր Տարի, Մարտի 8) պատվիրեք ավելի
                շուտ՝ ծանրաբեռնվածությունից խուսափելու համար։
              </p>
            </section>

            <section id="fees" className="dp__section">
              <h2>3. Առաքման արժեք</h2>
              <p>
                Առաքման արժեքը կարող է կախված լինել հասցեից և պատվերի չափից։
                Ստորև ներկայացված է օրինակային սանդղակ՝ որը կարող եք հարմարեցնել
                ձեր բիզնեսի իրական գներին։
              </p>

              <div className="dp__tableWrap" role="region" aria-label="Առաքման արժեքի սանդղակ">
                <table className="dp__table">
                  <thead>
                    <tr>
                      <th>Տարածք</th>
                      <th>Ստանդարտ առաքում</th>
                      <th>Շտապ (եթե հասանելի է)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Երևան (կենտրոնական գոտի)</td>
                      <td>1,000 ֏</td>
                      <td>1,500 ֏</td>
                    </tr>
                    <tr>
                      <td>Երևան (այլ գոտիներ)</td>
                      <td>1,500 ֏</td>
                      <td>2,000 ֏</td>
                    </tr>
                    <tr>
                      <td>Մերձակա համայնքներ</td>
                      <td>Պայմանավորված</td>
                      <td>Պայմանավորված</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="dp__callout">
                <strong>Անվճար առաքում (optional)․</strong> Կարող եք սահմանել, օրինակ՝
                20,000 ֏-ից բարձր պատվերների համար՝ Երևանի սահմաններում։
              </div>
            </section>

            <section id="pickup" className="dp__section">
              <h2>4. Pickup՝ խանութից վերցնել</h2>
              <p>
                Դուք կարող եք ընտրել <strong>Pickup</strong> տարբերակը և պատվերը
                վերցնել մեր ֆիզիկական խանութից՝ ձեր նշած օրը/ժամին։
              </p>
              <ul>
                <li>Pickup-ը հաճախ անվճար է։</li>
                <li>Խնդրում ենք գալ ճշգրիտ ժամանակին, հատկապես՝ տորթերի դեպքում։</li>
                <li>Վերցնելու պահին անհրաժեշտ է նշել պատվերի անունը կամ համարը (եթե կա)։</li>
              </ul>
            </section>

            <section id="requirements" className="dp__section">
              <h2>5. Առաքման պայմաններ (ստանալու պահին)</h2>
              <ul>
                <li>
                  Խնդրում ենք ապահովել հասանելիություն դեպի հասցե (մուտք, դուռ,
                  դոմոֆոն) և պատասխանել զանգին՝ առաքումը արագ կազմակերպելու համար։
                </li>
                <li>
                  Եթե առաքիչը չի կարողանում կապ հաստատել, առաքումը կարող է
                  հետաձգվել կամ չեղարկվել՝ կախված իրավիճակից։
                </li>
                <li>
                  Խնդրում ենք ստանալիս ստուգել պատվերի արտաքին տեսքը և
                  համապատասխանությունը (անուն, չափ, քանակ)։
                </li>
              </ul>

              <div className="dp__callout">
                <strong>Կարևոր․</strong> Տորթերն ու նուրբ դեսերտները տեղափոխման
                ընթացքում պահանջում են խնամք։ Եթե pickup եք ընտրում՝ խորհուրդ է
                տրվում տեղափոխել հարթ մակերեսով և խուսափել ուժեղ շարժումներից։
              </div>
            </section>

            <section id="payment" className="dp__section">
              <h2>6. Վճարման եղանակներ</h2>
              <p>Վճարումը կարող է իրականացվել հետևյալ եղանակներով՝</p>
              <ul>
                <li>
                  <strong>Կանխիկ</strong>՝ առաքման պահին կամ խանութում։
                </li>
                <li>
                  <strong>Քարտով վճարում խանութում</strong> (եթե POS կա)։
                </li>
                <li>
                  <strong>Օնլայն վճարում</strong>՝ (եթե միացված է) օրինակ՝
                  IDram/Telcell/Stripe։
                </li>
              </ul>

              <div className="dp__callout">
                <strong>Նախավճար (optional)․</strong> Անհատական տորթերի կամ մեծ
                պատվերների դեպքում կարող է պահանջվել նախավճար՝ պատվերի
                հաստատման համար։
              </div>
            </section>

            <section id="invoices" className="dp__section">
              <h2>7. Հաշվարկ/չեկ</h2>
              <p>
                Վճարման պահին կարող եք ստանալ հաշվարկ/չեկ՝ ըստ կիրառվող
                ընթացակարգերի։ Եթե անհրաժեշտ է հաշիվ-ապրանքագիր կամ իրավաբանական
                անձի տվյալներով ձևակերպում, խնդրում ենք նշել պատվերի ընթացքում։
              </p>
            </section>

            <section id="issues" className="dp__section">
              <h2>8. Խնդիրներ և ուշացումներ</h2>
              <p>
                Հնարավոր են ուշացումներ՝ ճանապարհային իրավիճակի, եղանակային
                պայմանների կամ արտակարգ դեպքերի պատճառով։ Այդ դեպքում մենք
                կփորձենք նախապես տեղեկացնել և առաջարկել լավագույն լուծումը։
              </p>
              <ul>
                <li>Եթե պատվերը ստացել եք վնասված՝ անմիջապես կապվեք մեզ հետ և ուղարկեք լուսանկար։</li>
                <li>Եթե սխալ ապրանք է առաքվել՝ կկազմակերպենք փոխարինում՝ հնարավորինս արագ։</li>
              </ul>
            </section>

            <section id="contact" className="dp__section">
              <h2>9. Կապ</h2>
              <p>
                Հարցերի կամ հատուկ առաքման պայմանավորվածության համար կապվեք մեզ հետ։
              </p>

              <div className="dp__contactCard">
                <div>
                  <p className="dp__label">Բրենդ</p>
                  <p className="dp__value">{brand}</p>
                </div>
                <div>
                  <p className="dp__label">Հեռախոս</p>
                  <p className="dp__value">+374 XX XX XX XX</p>
                </div>
                <div>
                  <p className="dp__label">Էլ․ փոստ</p>
                  <p className="dp__value">orders@glazur.am</p>
                </div>
                <div>
                  <p className="dp__label">Հասցե</p>
                  <p className="dp__value">Երևան, (ավելացրու հասցեն)</p>
                </div>
              </div>

              <p className="dp__muted">
                Նշում․ Գները, գոտիները և վճարման եղանակները կարող եք հարմարեցնել ձեր
                իրական պայմաններին։
              </p>
            </section>

            <div className="dp__divider" />

            <p className="dp__footerNote">
              Շնորհակալություն {brand}-ը ընտրելու համար։ Մենք անում ենք առավելագույնը՝
              պատվերը ճիշտ ժամանակին և բարձր որակով հասցնելու համար։
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
