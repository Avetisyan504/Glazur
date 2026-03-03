import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { loadCart, saveCart, clearCart } from "../utils/cartStorage";

function formatAMD(value) {
  try {
    return new Intl.NumberFormat("hy-AM", {
      style: "currency",
      currency: "AMD",
      maximumFractionDigits: 0,
    }).format(value);
  } catch {
    return `${value} դր`;
  }
}

export default function CartPage() {
  const [items, setItems] = useState([]);
  const navigate = useNavigate();

  // Load once
  useEffect(() => {
    const stored = loadCart();
    setItems(stored);
  }, []);

  useEffect(() => {
  function handleCartUpdated(e) {
    setItems(e.detail || []);
  }

  window.addEventListener("cart:updated", handleCartUpdated);
  return () => window.removeEventListener("cart:updated", handleCartUpdated);
}, []);


  // Persist
  useEffect(() => {
    saveCart(items);
  }, [items]);

  const subtotal = useMemo(() => {
    return items.reduce((sum, it) => sum + it.price * it.qty, 0);
  }, [items]);

  // Delivery rule
  const deliveryFee = useMemo(() => {
    if (subtotal === 0) return 0;
    return subtotal >= 80000 ? 0 : 1500; // you set 80,000 free delivery
  }, [subtotal]);

  const total = subtotal + deliveryFee;

  function inc(id) {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, qty: Math.min(99, it.qty + 1) } : it))
    );
  }

  function dec(id) {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, qty: Math.max(1, it.qty - 1) } : it))
    );
  }

  function remove(id) {
    setItems((prev) => prev.filter((it) => it.id !== id));
  }

  function onClear() {
    clearCart();
    setItems([]);
  }

  function onCheckout() {
    // Go to checkout route
    navigate("/checkout");
  }

  function onGoProducts() {
    navigate("/products");
  }

  // OPTIONAL demo
  function seedDemo() {
    const demo = [
      {
        id: "cake-001",
        name: "Շոկոլադային տորթ",
        price: 12000,
        image:
          "https://images.unsplash.com/photo-1542826438-bd32f43d626f?auto=format&fit=crop&w=1200&q=70",
        unit: "1 կգ",
        qty: 1,
      },
      {
        id: "cookie-001",
        name: "Շոկոլադե կուկիներ",
        price: 4500,
        image:
          "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1200&q=70",
        unit: "12 հատ",
        qty: 2,
      },
    ];
    setItems(demo);
  }

  return (
    <div className="gz-cartPage">
      <section className="gz-cartShell">
        <header className="gz-cartHero">
          <div>
            <p className="gz-cartEyebrow">GlaZur • Զամբյուղ</p>
            <h1 className="gz-cartTitle">Քո զամբյուղը</h1>
            <p className="gz-cartSubtitle">
              Ստուգիր քո ընտրված ապրանքները, կարգավորիր քանակը և անցիր checkout։
            </p>
          </div>

          <div className="gz-cartHeroRight">
            <div className="gz-cartPill">
              <span className="gz-cartDot" />
              <span>
                {subtotal >= 80000
                  ? "Անվճար առաքում՝ ակտիվ ✅"
                  : "Անվճար առաքում՝ սկսած 80,000 դր-ից"}
              </span>
            </div>

            <div className="gz-cartHeroBtns">
              <button
                className="gz-cartBtn gz-cartBtn--ghost"
                type="button"
                onClick={onClear}
                disabled={items.length === 0}
              >
                Մաքրել զամբյուղը
              </button>

              <button
                className="gz-cartBtn"
                type="button"
                onClick={onCheckout}
                disabled={items.length === 0}
              >
                Անցնել Checkout
              </button>
            </div>
          </div>
        </header>

        {items.length === 0 ? (
          <div className="gz-cartEmpty">
            <div className="gz-cartEmptyCard">
              <h3 className="gz-cartEmptyTitle">Զամբյուղը դատարկ է 🧁</h3>
              <p className="gz-cartEmptyText">
                Ավելացրու ապրանքներ «Ապրանքներ» էջից, և վերադարձիր այստեղ։
              </p>

              <div className="gz-cartEmptyActions">
                <button className="gz-cartBtn" type="button" onClick={seedDemo}>
                  Դնել Demo ապրանքներ (test)
                </button>

                <button
                  className="gz-cartBtn gz-cartBtn--ghost"
                  type="button"
                  onClick={onGoProducts}
                >
                  Գնալ Ապրանքներ
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="gz-cartGrid">
            {/* LEFT: Items */}
            <div className="gz-cartList">
              {items.map((it) => (
                <article key={it.id} className="gz-cartItem">
                  <div className="gz-cartItemImg">
                    <img src={it.image} alt={it.name} loading="lazy" />
                  </div>

                  <div className="gz-cartItemBody">
                    <div className="gz-cartItemTop">
                      <div>
                        <h3 className="gz-cartItemTitle">{it.name}</h3>
                        <p className="gz-cartItemMeta">{it.unit}</p>
                      </div>

                      <div className="gz-cartItemPrice">{formatAMD(it.price)}</div>
                    </div>

                    <div className="gz-cartItemBottom">
                      <div className="gz-qty">
                        <button
                          className="gz-qtyBtn"
                          type="button"
                          onClick={() => dec(it.id)}
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>

                        <div className="gz-qtyNum">{it.qty}</div>

                        <button
                          className="gz-qtyBtn"
                          type="button"
                          onClick={() => inc(it.id)}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>

                      <div className="gz-cartLineTotal">{formatAMD(it.price * it.qty)}</div>

                      <button
                        className="gz-removeBtn"
                        type="button"
                        onClick={() => remove(it.id)}
                      >
                        Հեռացնել
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* RIGHT: Summary */}
            <aside className="gz-summary">
              <div className="gz-summaryCard">
                <h2 className="gz-summaryTitle">Պատվերի ամփոփում</h2>

                <div className="gz-summaryRow">
                  <span>Ենթագումար</span>
                  <span>{formatAMD(subtotal)}</span>
                </div>

                <div className="gz-summaryRow">
                  <span>Առաքում</span>
                  <span>{deliveryFee === 0 ? "Անվճար" : formatAMD(deliveryFee)}</span>
                </div>

                <div className="gz-divider" />

                <div className="gz-summaryRow gz-summaryRow--total">
                  <span>Ընդհանուր</span>
                  <span>{formatAMD(total)}</span>
                </div>

                <button
                  className="gz-cartBtn gz-cartBtn--full"
                  type="button"
                  onClick={onCheckout}
                >
                  Անցնել Checkout
                </button>

                <p className="gz-summaryNote">
                  Pickup կամ առաքում տարբերակը կընտրես Checkout-ում։ Անհատական տորթերի
                  դեպքում հնարավոր է նախապես հաստատում։
                </p>
              </div>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}
