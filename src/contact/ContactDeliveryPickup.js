import React from "react";

export default function ContactDeliveryPickup() {
  return (
    <section className="contactSection contactDelivery" aria-label="Delivery and pickup">
      <div className="container">
        <div className="deliveryWrap">
          <div className="deliveryCard">
            <h2 className="sectionTitle">Առաքում և pickup</h2>
            <p className="sectionSubtitle">
              Ընտրիր՝ ինչպես է հարմար ստանալ պատվերդ։
            </p>

            <div className="deliveryList">
              <div className="deliveryItem">
                <p className="deliveryTitle">Pickup</p>
                <p className="deliveryText">
                  կարող ես պատվիրել օնլայն և վերցնել խանութից՝ նախապես նշված ժամին։
                </p>
              </div>

              <div className="deliveryItem">
                <p className="deliveryTitle">Առաքում</p>
                <p className="deliveryText">
                  առաքումը կատարվում է համաձայն պայմանավորված ժամի (քաղաք/շրջանները կարող ենք
                  սահմանել առանձին էջում)։
                </p>
              </div>

              <div className="deliveryItem">
                <p className="deliveryTitle">Անհատական տորթեր</p>
                <p className="deliveryText">
                  խորհուրդ ենք տալիս պատվիրել նախապես՝ պատրաստման ժամանակը հաշվի առնելու համար։
                </p>
              </div>
            </div>

            <div className="deliveryActions">
              <a className="btnPrimary" href="/products">Տեսնել տեսականին</a>
              <a className="btnGhost" href="/custom-order">Անհատական տորթ պատվիրել</a>
            </div>
          </div>

          <div className="imageCard deliveryImage" aria-label="Delivery image"></div>
        </div>
      </div>
    </section>
  );
}
