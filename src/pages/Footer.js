import React from "react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="gz-footer" aria-labelledby="footer-title">
      <div className="gz-footer__container">
        <a className="gz-brand" href="/">
          <div className="gz-brand__logo1" />
        </a>

        <div className="gz-footer__grid">
          {/* Contact */}
          <section className="gz-footer__col" aria-label="Կապ">
            <h3 className="gz-footer__heading">Կապ</h3>

            <ul className="gz-footer__list">
              <li className="gz-footer__item">
                <span className="gz-footer__label">Հեռ․</span>
                <a className="gz-footer__link" href="tel:+374XXXXXXXX">
                  +374 XX XX XX XX
                </a>
              </li>

              <li className="gz-footer__item">
                <span className="gz-footer__label">Email․</span>
                <a className="gz-footer__link" href="mailto:hello@glazur.am">
                  hello@glazur.am
                </a>
              </li>

              <li className="gz-footer__item">
                <span className="gz-footer__label">Հասցե․</span>
                <span className="gz-footer__text">Խանութի հասցե (օր․ Երևան, …)</span>
              </li>
            </ul>
          </section>

          {/* Hours */}
          <section className="gz-footer__col" aria-label="Աշխատանքային ժամեր">
            <h3 className="gz-footer__heading">Աշխատանքային ժամեր</h3>

            <ul className="gz-footer__list">
              <li className="gz-footer__item">
                <span className="gz-footer__label">Երկ–Շաբ՝</span>
                <span className="gz-footer__text">10:00–20:00</span>
              </li>
              <li className="gz-footer__item">
                <span className="gz-footer__label">Կիր՝</span>
                <span className="gz-footer__text">10:00–18:00</span>
              </li>
            </ul>
          </section>

          {/* Useful */}
          <nav className="gz-footer__col" aria-label="Օգտակար">
            <h3 className="gz-footer__heading">Օգտակար</h3>

            <ul className="gz-footer__list">
              <li className="gz-footer__item">
                <a className="gz-footer__link" href="/delivery-payment" target="_blank" rel="noopener noreferrer">
                  Առաքում և վճարում
                </a>
              </li>
              <li className="gz-footer__item">
                <a className="gz-footer__link" href="/terms" target="_blank" rel="noopener noreferrer">
                  Պատվերի պայմաններ
                </a>
              </li>
              <li className="gz-footer__item">
                <a className="gz-footer__link" href="/privacy" target="_blank" rel="noopener noreferrer">
                  Գաղտնիություն
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="gz-footer__bottom">
          <p className="gz-footer__copyright">
            © {year} GlaZur. Բոլոր իրավունքները պաշտպանված են։
          </p>

          <div className="gz-footer__meta">
            <a className="gz-footer__link gz-footer__metaLink" href="/terms" target="_blank" rel="noopener noreferrer">
              Terms
            </a>
            <span className="gz-footer__dot" aria-hidden="true">•</span>
            <a className="gz-footer__link gz-footer__metaLink" href="/privacy" target="_blank" rel="noopener noreferrer">
              Privacy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
