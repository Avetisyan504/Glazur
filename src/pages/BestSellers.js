import React from "react";

export default function BestSellers({ items = [], onAddToCart, onViewDetails }) {
  const safeItems = Array.isArray(items) ? items : [];

  return (
    <section className="bs">
      <div className="bs__container">
        <header className="bs__header">
          <h2 className="bs__title">Սիրված ընտրանին</h2>
          <p className="bs__subtitle">
            Մեր հաճախորդների ամենաշատ պատվիրած համերը՝ պատրաստ՝ այսօրվա համար։
          </p>
        </header>

        <div className="bs__grid">
          {safeItems.length === 0 ? (
            <div className="bs__empty">
              Այս պահին ցուցադրելու ապրանքներ չկան։
            </div>
          ) : (
            safeItems.map((p) => (
              <article key={p.id} className="bs__card">
                <div className="bs__imageWrap">
                  <img
                    className="bs__image"
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://via.placeholder.com/600x400?text=GlaZur";
                    }}
                  />
                </div>

                <div className="bs__content">
                  <div className="bs__meta">
                    <h3 className="bs__name">{p.name}</h3>
                    <div className="bs__price">
                      {typeof p.price === "number"
                        ? `${p.price.toLocaleString("hy-AM")} դրամ`
                        : p.price}
                    </div>
                  </div>

                  {p.shortDesc ? (
                    <p className="bs__desc">{p.shortDesc}</p>
                  ) : null}

                  <div className="bs__actions">
                    <button
                      type="button"
                      className="bs__btn bs__btn--primary"
                      onClick={() => onAddToCart?.(p)}
                    >
                      Ավելացնել զամբյուղ
                    </button>

                    <button
                      type="button"
                      className="bs__btn bs__btn--ghost"
                      onClick={() => onViewDetails?.(p)}
                    >
                      Դիտել մանրամասները
                    </button>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
