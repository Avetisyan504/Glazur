import React from "react";
import promiseImg from "../assets/images/promise.jpeg";

export default function AboutPromise() {
  return (
    <section className="section sectionSoft">
      <div className="container grid2">
        <div className="mediaCard">
          <img className="mediaCard__img" src={promiseImg} alt="Fresh cake closeup" />
        </div>

        <div className="contentCard">
          <h2 className="h2">GlaZur-ի խոստումը</h2>
          <p className="p">
            Մենք խոստանում ենք՝ <strong>թարմություն</strong>, <strong>համ</strong>,
            <strong> գեղեցիկ տեսք</strong>, և <strong>հստակ ժամկետներ</strong>։
          </p>
          <div className="checkRow">
            <span className="check">✅</span>
            <span className="p">
              Եթե պատվերի մեջ կա հատուկ պահանջ, մենք միշտ կկապվենք՝ մանրամասները հաստատելու համար։
            </span>
          </div>

          <div className="divider" />

          <div className="pillRow">
            <span className="pill">Թարմ</span>
            <span className="pill">Պրեմիում</span>
            <span className="pill">Ժամանակին</span>
            <span className="pill">Սիրով</span>
          </div>
        </div>
      </div>
    </section>
  );
}
