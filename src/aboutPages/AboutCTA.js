import React from "react";
import ctaImg from "../assets/images/cta.jpeg";

export default function AboutCTA() {
  return (
    <section className="ctaSection" aria-label="About call to action">
      <div
        className="ctaSection__bg"
        style={{ backgroundImage: `url(${ctaImg})` }}
        role="img"
        aria-label="Cakes background"
      />
      <div className="container ctaSection__content">
        <div className="ctaCard">
          <h2 className="h2">Պատրաստ ես ընտրել քո հաջորդ քաղցրը՞</h2>
          <p className="p">
            Ընտրիր մեր տեսականուց կամ պատվիրիր անհատական տորթ՝ քո գաղափարով ու մակագրությամբ։
          </p>
          <div className="actionsRow">
            <a className="btn btnPrimary" href="/products">
              Տեսնել տեսականին
            </a>
            <a className="btn btnGhost" href="/custom-order">
              Անհատական տորթ պատվիրել
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
