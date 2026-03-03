import React, { useMemo, useState } from "react";
import { loadCart, saveCart } from "../utils/cartStorage";

const CATEGORIES = [
  { key: "all", label: "Բոլորը" },
  { key: "cakes", label: "Տորթեր" },
  { key: "cookies", label: "Թխվածքաբլիթներ" },
  { key: "tarts", label: "Տարտեր" },
  { key: "jellies", label: "Ժելեներ" },
];

// Demo data (փոխարինիր քո API/Supabase տվյալներով)
const DEMO_PRODUCTS = [
  {
    id: "cake-001",
    name: "Շոկոլադային տորթ",
    category: "cakes",
    price: 12000,
    unit: "AMD",
    meta: "1 կգ • Custom available",
    tags: ["Bestseller"],
    img: "https://images.unsplash.com/photo-1542826438-bd32f43d626f?auto=format&fit=crop&w=1200&q=70",
  },
  {
    id: "cake-002",
    name: "Ելակով տորթ",
    category: "cakes",
    price: 14000,
    unit: "AMD",
    meta: "1 կգ • Fresh",
    tags: ["New"],
    img: "https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?auto=format&fit=crop&w=1200&q=70",
  },
  {
    id: "cookie-001",
    name: "Շոկոլադ չիպս քուքի",
    category: "cookies",
    price: 4500,
    unit: "AMD",
    meta: "12 հատ • Box",
    tags: [],
    img: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1200&q=70",
  },
  {
    id: "tart-001",
    name: "Մրգային տարտ",
    category: "tarts",
    price: 6500,
    unit: "AMD",
    meta: "Միջին չափ • Seasonal",
    tags: ["Popular"],
    img: "https://images.unsplash.com/photo-1514517220017-8ce97a34a7b6?auto=format&fit=crop&w=1200&q=70",
  },
  {
    id: "jelly-001",
    name: "Մանգո ժելե",
    category: "jellies",
    price: 2200,
    unit: "AMD",
    meta: "1 բաժակ • Light",
    tags: [],
    img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1200&q=70",
  },
  {
    id: "other-001",
    name: "Սեզոնային փաթեթ",
    category: "others",
    price: 9900,
    unit: "AMD",
    meta: "Լիմիտավորված",
    tags: ["Limited"],
    img: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=1200&q=70",
  },
];

function formatPrice(amount, unit) {
  try {
    return new Intl.NumberFormat("hy-AM").format(amount) + " " + unit;
  } catch {
    return `${amount} ${unit}`;
  }
}

function CategoryPills({ active, onChange }) {
  return (
    <div className="gz-cats" role="tablist" aria-label="Product categories">
      {CATEGORIES.map((c) => (
        <button
          key={c.key}
          className={`gz-pill ${active === c.key ? "is-active" : ""}`}
          onClick={() => onChange(c.key)}
          role="tab"
          aria-selected={active === c.key}
          type="button"
        >
          {c.label}
        </button>
      ))}
    </div>
  );
}

function ProductCard({ product, onAdd, onView }) {
  return (
    <article className="gz-card">
      <div className="gz-card__media">
        <img
          src={product.img}
          alt={product.name}
          loading="lazy"
          className="gz-card__img"
        />
        {product.tags?.length > 0 && (
          <div className="gz-badges">
            {product.tags.slice(0, 2).map((t) => (
              <span key={t} className="gz-badge">
                {t}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="gz-card__body">
        <div className="gz-card__top">
          <h3 className="gz-card__title">{product.name}</h3>
          <div className="gz-card__price">{formatPrice(product.price, product.unit)}</div>
        </div>

        {product.meta && <p className="gz-card__meta">{product.meta}</p>}

        <div className="gz-card__actions">
          <button className="gz-btn gz-btn--primary" onClick={() => onAdd(product)} type="button">
            Ավելացնել զամբյուղ
          </button>
          <button className="gz-btn gz-btn--ghost" onClick={() => onView(product)} type="button">
            Դիտել
          </button>
        </div>
      </div>
    </article>
  );
}

export default function ProductsPage() {
  const [activeCat, setActiveCat] = useState("cakes");
  const [query, setQuery] = useState("");

  // ✅ soft toast (instead of alert)
  const [toast, setToast] = useState({ open: false, text: "" });

  const products = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DEMO_PRODUCTS.filter((p) => {
      const inCat = p.category === activeCat;
      const inSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        (p.meta || "").toLowerCase().includes(q);
      return inCat && inSearch;
    });
  }, [activeCat, query]);

  function showToast(text) {
    setToast({ open: true, text });
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => setToast({ open: false, text: "" }), 1800);
  }

  // ✅ FIXED + sends cart update event
  function onAddToCart(product) {
    const cart = loadCart();

    const existing = cart.find((x) => x.id === product.id);

    const next = existing
      ? cart.map((x) =>
          x.id === product.id ? { ...x, qty: (x.qty || 1) + 1 } : x
        )
      : [
          ...cart,
          {
            id: product.id,
            name: product.name,
            price: Number(product.price) || 0,
            image: product.img || "",
            unit: product.unit || "AMD",
            qty: 1,
          },
        ];

    saveCart(next);

    window.dispatchEvent(new CustomEvent("cart:updated", { detail: next }));

    showToast(`Ավելացվեց զամբյուղ՝ ${product.name}`);
  }

  function handleView(product) {
    showToast(`Դիտել՝ ${product.name}`);
  }

  return (
    <main className="gz-page">
      {/* ✅ Toast */}
      {toast.open && (
        <div className="gz-toast" role="status" aria-live="polite">
          <span className="gz-toast__dot" />
          <span>{toast.text}</span>
        </div>
      )}

      <header className="gz-hero">
        <div className="gz-hero__text">
          <h1 className="gz-h1">Մեր տեսականին</h1>
          <p className="gz-subtitle">
            Բացահայտիր GlaZur-ի տորթերը, թխվածքաբլիթները, տարտերը և ժելեները՝ թարմ պատրաստված և բարձր որակով։
          </p>

          <div className="gz-search">
            <label className="gz-label" htmlFor="search">
              Որոնում
            </label>
            <input
              id="search"
              className="gz-input"
              placeholder="Օր․ շոկոլադ, ելակ, տարտ..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="gz-hero__panel" aria-hidden="true">
          <div className="gz-panel__top">
            <div className="gz-dot" />
            <div className="gz-dot" />
            <div className="gz-dot" />
          </div>
          <div className="gz-panel__body">
            <div className="gz-panel__line" />
            <div className="gz-panel__line" />
            <div className="gz-panel__line short" />
          </div>
        </div>
      </header>

      <section className="gz-section">
        <div className="gz-section__head">
          <h2 className="gz-h2">Կատեգորիաներ</h2>
          <p className="gz-muted">Ընտրիր բաժինը և պատվիրիր օնլայն։</p>
        </div>

        <CategoryPills active={activeCat} onChange={setActiveCat} />
      </section>

      <section className="gz-section">
        <div className="gz-section__head gz-row">
          <h2 className="gz-h2">Ապրանքներ</h2>
          <div className="gz-count">{products.length} արդյունք</div>
        </div>

        {products.length === 0 ? (
          <div className="gz-empty">
            <h3 className="gz-empty__title">Այս բաժնում արդյունքներ չկան</h3>
            <p className="gz-empty__text">Փորձիր փոխել որոնումը կամ ընտրել այլ կատեգորիա։</p>
            <button className="gz-btn gz-btn--primary" onClick={() => setQuery("")} type="button">
              Մաքրել որոնումը
            </button>
          </div>
        ) : (
          <div className="gz-grid">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} onAdd={onAddToCart} onView={handleView} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
