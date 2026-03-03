import React from "react";

export default function CustomCakeBanner({
  onClick,
  href = "/custom-cakes",
}) {
  return (
    <section className="gzl-banner" aria-label="Custom cake banner">
      <div className="gzl-banner__inner">
        <div className="gzl-banner__content">
          <p className="gzl-banner__eyebrow">Անհատական պատվեր</p>

          <h2 className="gzl-banner__title">Ստեղծիր քո տորթը՝ GlaZur-ի հետ</h2>

          <p className="gzl-banner__text">
            Թեմա, գույներ, մակագրություն, չափ… ասա՝ ինչ ես ուզում, մենք
            կպատրաստենք հենց քո պատվերով։
          </p>

          <div className="gzl-banner__actions">
            {/* Եթե ուզում ես SPA routing՝ onClick տուր parent-ից, հակառակ դեպքում կգնա href-ով */}
            <a
              className="gzl-btn gzl-btn--primary"
              href={href}
              onClick={onClick}
            >
              Լրացնել անհատական պատվեր
            </a>

            <a className="gzl-btn gzl-btn--ghost" href="/products">
              Տեսնել տեսականին
            </a>
          </div>
        </div>

        <div className="gzl-banner__visual" aria-hidden="true">
          <div className="gzl-banner__blob gzl-banner__blob--one" />
          <div className="gzl-banner__blob gzl-banner__blob--two" />
          <div className="gzl-banner__card">
            <div className="gzl-banner__badge">✨ Custom</div>
            <div className="gzl-banner__placeholder">
            </div>
            <div className="gzl-banner__mini">
              <span>🎂 Թեմա</span>
              <span>✍️ Մակագրություն</span>
              <span>📏 Չափ</span>
              <span>🎨 Գույներ</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
