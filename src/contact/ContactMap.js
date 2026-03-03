import React from "react";

export default function ContactMap() {
  return (
    <section className="contactSection" aria-label="Map placeholder">
      <div className="container">
        <div className="sectionHeader">
          <h2 className="sectionTitle">Գտնել մեզ քարտեզով</h2>
          <p className="sectionSubtitle">
            Այստեղ կարող ես ավելացնել Google Maps embed-ը։
          </p>
        </div>

        <div className="mapBox" role="img" aria-label="Map placeholder">
          <div className="mapOverlay">
            <p className="mapTitle">Map Placeholder</p>
            <p className="mapText">
              Հետագայում այստեղ տեղադրիր Google Maps iframe-ը կամ քարտեզի component-ը։
            </p>
            <a className="btnGhost" href="#contact-form">Գրել հաղորդագրություն</a>
          </div>
        </div>
      </div>
    </section>
  );
}
