import React from "react";

export default function ContactSocial() {
  return (
    <section className="contactSocial" aria-label="Social links">
      <div className="container">
        <div className="socialInner">
          <h2 className="sectionTitle">Հետևիր մեզ</h2>
          <p className="sectionSubtitle">
            Տես նոր համեր, առաջարկներ ու պատվերի օրինակներ՝ մեր էջերում։
          </p>

          <div className="socialActions">
            <a className="btnPrimary" href="https://instagram.com" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a className="btnGhost" href="https://facebook.com" target="_blank" rel="noreferrer">
              Facebook
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
