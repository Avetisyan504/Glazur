import React from "react";
import storyImg from "../assets/images/about-story.jpeg";

export default function AboutStory() {
  return (
    <section className="section">
      <div className="container grid2">
        <div className="mediaCard">
          <img className="mediaCard__img" src={storyImg} alt="GlaZur shop and cakes" />
        </div>

        <div className="contentCard">
          <h2 className="h2">Մեր պատմությունը</h2>
          <p className="p">
            GlaZur-ը սկսվել է որպես ֆիզիկական խանութ, որտեղ մարդիկ գալիս էին հատուկ
            պահերի համար՝ ծննդյան օր, ընտանիքի հավաք, նշանադրություն կամ պարզապես՝
            լավ օր ունենալու համար։
          </p>
          <p className="p">
            Ժամանակի ընթացքում հասկացանք՝ մեր հաճախորդները ուզում են նույն որակը
            ստանալ նաև օնլայն՝ արագ պատվիրելով և ստանալով առաքմամբ կամ pickup
            տարբերակով։ Այդպես էլ ստեղծվեց GlaZur-ի օնլայն խանութը՝ նույն ջերմությամբ
            ու նույն որակով։
          </p>

          <div className="divider" />

          <div className="miniStats">
            <div className="miniStat">
              <div className="miniStat__num">Daily</div>
              <div className="miniStat__label">Թարմ պատրաստում</div>
            </div>
            <div className="miniStat">
              <div className="miniStat__num">Premium</div>
              <div className="miniStat__label">Բաղադրիչներ</div>
            </div>
            <div className="miniStat">
              <div className="miniStat__num">Care</div>
              <div className="miniStat__label">Մանրուքների համար</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
