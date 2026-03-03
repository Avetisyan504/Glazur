import React, { useEffect, useMemo, useState } from "react";
import { loadCart, clearCart } from "../utils/cartStorage";
import { saveOrder } from "../utils/orderStorage";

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

function todayISO() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function nowTimeRounded() {
  // default time: next whole hour
  const d = new Date();
  d.setMinutes(0, 0, 0);
  d.setHours(d.getHours() + 1);
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}

function validatePhone(phone) {
  const p = phone.trim();
  // simple: allow +374 + digits, or digits length >= 8
  if (p.length < 8) return false;
  return true;
}

export default function CheckoutPage() {
  const [cart, setCart] = useState([]);
  const [mode, setMode] = useState("delivery"); // delivery | pickup
  const [payment, setPayment] = useState("cash"); // cash | card_later (phase 1)
  const [date, setDate] = useState(todayISO());
  const [time, setTime] = useState(nowTimeRounded());

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    entrance: "",
    floor: "",
    apt: "",
    note: "",
  });

  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState({ type: "idle", msg: "" });

  useEffect(() => {
    const stored = loadCart();
    setCart(stored);
  }, []);

  const subtotal = useMemo(
    () => cart.reduce((sum, it) => sum + it.price * it.qty, 0),
    [cart]
  );

  const deliveryFee = useMemo(() => {
    if (subtotal === 0) return 0;
    return subtotal >= 80000 ? 0 : 1500;
  }, [subtotal]);

  const total = subtotal + (mode === "delivery" ? deliveryFee : 0);

  const isEmpty = cart.length === 0;

  function updateField(key, value) {
    setForm((p) => ({ ...p, [key]: value }));
  }

  function touch(key) {
    setTouched((p) => ({ ...p, [key]: true }));
  }

  const errors = useMemo(() => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = "Գրիր անուն-ազգանունը";
    if (!validatePhone(form.phone)) e.phone = "Գրիր ճիշտ հեռախոսահամար";
    if (mode === "delivery") {
      if (!form.address.trim()) e.address = "Գրիր առաքման հասցեն";
    }
    if (!date) e.date = "Ընտրիր օրը";
    if (!time) e.time = "Ընտրիր ժամը";
    return e;
  }, [form, mode, date, time]);

  const canSubmit = !isEmpty && Object.keys(errors).length === 0;

  function markAllTouched() {
    setTouched({
      fullName: true,
      phone: true,
      address: true,
      date: true,
      time: true,
    });
  }

  function onSubmit(e) {
    e.preventDefault();
    setStatus({ type: "idle", msg: "" });

    if (!canSubmit) {
      markAllTouched();
      setStatus({ type: "error", msg: "Խնդրում եմ լրացրու պարտադիր դաշտերը։" });
      return;
    }

    const order = {
      id: `ord_${Date.now()}`,
      createdAt: new Date().toISOString(),
      mode,
      payment,
      schedule: { date, time },
      customer: {
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
      },
      delivery:
        mode === "delivery"
          ? {
              address: form.address.trim(),
              entrance: form.entrance.trim(),
              floor: form.floor.trim(),
              apt: form.apt.trim(),
            }
          : null,
      note: form.note.trim(),
      items: cart.map((it) => ({
        id: it.id,
        name: it.name,
        unit: it.unit,
        price: it.price,
        qty: it.qty,
        lineTotal: it.price * it.qty,
      })),
      pricing: {
        subtotal,
        deliveryFee: mode === "delivery" ? deliveryFee : 0,
        total,
        currency: "AMD",
      },
      status: "new",
    };

    saveOrder(order);
    clearCart();
    setCart([]);
    setStatus({
      type: "success",
      msg: "Պատվերը ընդունվեց ✅ Շուտով կկապվենք՝ հաստատելու համար։",
    });

    // You can navigate to /thank-you later
    // window.location.href = "/thank-you";
  }

  return (
    <div className="gz-checkoutPage">
      <section className="gz-checkoutShell">
        <header className="gz-coHero">
          <div>
            <p className="gz-coEyebrow">GlaZur • Checkout</p>
            <h1 className="gz-coTitle">Պատվերի ձևավորում</h1>
            <p className="gz-coSubtitle">
              Լրացրու տվյալները, ընտրիր առաքում կամ pickup, և հաստատիր պատվերը։
            </p>
          </div>

          <div className="gz-coHint">
            <span className="gz-coDot" />
            <span>
              {mode === "delivery"
                ? subtotal >= 80000
                  ? "Առաքումը անվճար է ✅"
                  : "Առաքում՝ 1,500 դր (անվճար՝ 80,000+ դր)"
                : "Pickup՝ խանութից վերցնել"}
            </span>
          </div>
        </header>

        {isEmpty ? (
          <div className="gz-coEmpty">
            <div className="gz-coEmptyCard">
              <h3 className="gz-coEmptyTitle">Զամբյուղը դատարկ է 🧁</h3>
              <p className="gz-coEmptyText">
                Նախ ավելացրու ապրանքներ, հետո անցիր Checkout։
              </p>
              <button
                className="gz-coBtn"
                type="button"
                onClick={() => alert("Navigate to /products")}
              >
                Գնալ Ապրանքներ
              </button>
            </div>
          </div>
        ) : (
          <div className="gz-coGrid">
            {/* LEFT: FORM */}
            <form className="gz-coForm" onSubmit={onSubmit}>
              {/* MODE */}
              <section className="gz-coCard">
                <h2 className="gz-coH2">Ստացման տարբերակ</h2>

                <div className="gz-toggle">
                  <button
                    type="button"
                    className={`gz-toggleBtn ${mode === "delivery" ? "is-active" : ""}`}
                    onClick={() => setMode("delivery")}
                  >
                    Առաքում
                  </button>
                  <button
                    type="button"
                    className={`gz-toggleBtn ${mode === "pickup" ? "is-active" : ""}`}
                    onClick={() => setMode("pickup")}
                  >
                    Pickup
                  </button>
                </div>

                <p className="gz-coMuted">
                  {mode === "delivery"
                    ? "Առաքման դեպքում նշիր հասցեն՝ մանրամասներով։"
                    : "Pickup-ի դեպքում կգամ՝ ընտրած ժամին։"}
                </p>
              </section>

              {/* SCHEDULE */}
              <section className="gz-coCard">
                <h2 className="gz-coH2">Օր և ժամ</h2>

                <div className="gz-row2">
                  <div className="gz-field">
                    <label className="gz-label" htmlFor="date">
                      Օր *
                    </label>
                    <input
                      id="date"
                      type="date"
                      className={`gz-input ${touched.date && errors.date ? "is-error" : ""}`}
                      value={date}
                      min={todayISO()}
                      onChange={(e) => setDate(e.target.value)}
                      onBlur={() => touch("date")}
                    />
                    {touched.date && errors.date ? (
                      <div className="gz-err">{errors.date}</div>
                    ) : null}
                  </div>

                  <div className="gz-field">
                    <label className="gz-label" htmlFor="time">
                      Ժամ *
                    </label>
                    <input
                      id="time"
                      type="time"
                      className={`gz-input ${touched.time && errors.time ? "is-error" : ""}`}
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      onBlur={() => touch("time")}
                    />
                    {touched.time && errors.time ? (
                      <div className="gz-err">{errors.time}</div>
                    ) : null}
                  </div>
                </div>

                <p className="gz-coMuted">
                  Խորհուրդ ենք տալիս ընտրել ժամանակ՝ պատրաստման/առաքման համար հարմար։
                </p>
              </section>

              {/* CONTACT */}
              <section className="gz-coCard">
                <h2 className="gz-coH2">Կոնտակտային տվյալներ</h2>

                <div className="gz-row2">
                  <div className="gz-field">
                    <label className="gz-label" htmlFor="fullName">
                      Անուն Ազգանուն *
                    </label>
                    <input
                      id="fullName"
                      className={`gz-input ${touched.fullName && errors.fullName ? "is-error" : ""}`}
                      placeholder="Օր․ Մարիաննե Կ."
                      value={form.fullName}
                      onChange={(e) => updateField("fullName", e.target.value)}
                      onBlur={() => touch("fullName")}
                    />
                    {touched.fullName && errors.fullName ? (
                      <div className="gz-err">{errors.fullName}</div>
                    ) : null}
                  </div>

                  <div className="gz-field">
                    <label className="gz-label" htmlFor="phone">
                      Հեռախոս *
                    </label>
                    <input
                      id="phone"
                      className={`gz-input ${touched.phone && errors.phone ? "is-error" : ""}`}
                      placeholder="+374 XX XX XX XX"
                      value={form.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      onBlur={() => touch("phone")}
                    />
                    {touched.phone && errors.phone ? (
                      <div className="gz-err">{errors.phone}</div>
                    ) : null}
                  </div>
                </div>

                <div className="gz-field">
                  <label className="gz-label" htmlFor="email">
                    Email (optional)
                  </label>
                  <input
                    id="email"
                    type="email"
                    className="gz-input"
                    placeholder="example@email.com"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                  />
                </div>
              </section>

              {/* ADDRESS (only delivery) */}
              {mode === "delivery" ? (
                <section className="gz-coCard">
                  <h2 className="gz-coH2">Առաքման հասցե</h2>

                  <div className="gz-field">
                    <label className="gz-label" htmlFor="address">
                      Հասցե *
                    </label>
                    <input
                      id="address"
                      className={`gz-input ${touched.address && errors.address ? "is-error" : ""}`}
                      placeholder="Քաղաք, փողոց, տուն"
                      value={form.address}
                      onChange={(e) => updateField("address", e.target.value)}
                      onBlur={() => touch("address")}
                    />
                    {touched.address && errors.address ? (
                      <div className="gz-err">{errors.address}</div>
                    ) : null}
                  </div>

                  <div className="gz-row3">
                    <div className="gz-field">
                      <label className="gz-label" htmlFor="entrance">
                        Մուտք (optional)
                      </label>
                      <input
                        id="entrance"
                        className="gz-input"
                        placeholder="Օր․ 2"
                        value={form.entrance}
                        onChange={(e) => updateField("entrance", e.target.value)}
                      />
                    </div>
                    <div className="gz-field">
                      <label className="gz-label" htmlFor="floor">
                        Հարկ (optional)
                      </label>
                      <input
                        id="floor"
                        className="gz-input"
                        placeholder="Օր․ 5"
                        value={form.floor}
                        onChange={(e) => updateField("floor", e.target.value)}
                      />
                    </div>
                    <div className="gz-field">
                      <label className="gz-label" htmlFor="apt">
                        Բնակարան (optional)
                      </label>
                      <input
                        id="apt"
                        className="gz-input"
                        placeholder="Օր․ 27"
                        value={form.apt}
                        onChange={(e) => updateField("apt", e.target.value)}
                      />
                    </div>
                  </div>

                  <p className="gz-coMuted">
                    Եթե կա հատուկ նշում՝ դարպաս, կոդ, զանգի ձև, գրիր ներքևում։
                  </p>
                </section>
              ) : null}

              {/* NOTE */}
              <section className="gz-coCard">
                <h2 className="gz-coH2">Նշում (optional)</h2>
                <div className="gz-field">
                  <label className="gz-label" htmlFor="note">
                    Հավելյալ տեղեկություն պատվերի համար
                  </label>
                  <textarea
                    id="note"
                    className="gz-textarea"
                    placeholder="Օր․ խնդրում եմ զանգեք մոտենալուց առաջ / տորթի վրա գրեք…"
                    value={form.note}
                    onChange={(e) => updateField("note", e.target.value)}
                    rows={4}
                  />
                </div>
              </section>

              {/* PAYMENT (phase 1) */}
              <section className="gz-coCard">
                <h2 className="gz-coH2">Վճարում</h2>

                <div className="gz-radioRow">
                  <label className="gz-radio">
                    <input
                      type="radio"
                      name="payment"
                      checked={payment === "cash"}
                      onChange={() => setPayment("cash")}
                    />
                    <span>Վճարում տեղում (Cash)</span>
                  </label>

                  <label className="gz-radio">
                    <input
                      type="radio"
                      name="payment"
                      checked={payment === "card_later"}
                      onChange={() => setPayment("card_later")}
                    />
                    <span>Քարտով՝ ավելի ուշ (Phase 2)</span>
                  </label>
                </div>

                <p className="gz-coMuted">
                  Stripe/IDram/Telcell ինտեգրումը ավելացնում ենք հաջորդ փուլում։
                </p>
              </section>

              {/* STATUS + SUBMIT */}
              <section className="gz-coCard gz-coCard--last">
                {status.type === "error" ? (
                  <div className="gz-alert gz-alert--err">{status.msg}</div>
                ) : null}
                {status.type === "success" ? (
                  <div className="gz-alert gz-alert--ok">{status.msg}</div>
                ) : null}

                <button className="gz-coBtn gz-coBtn--full" type="submit" disabled={!canSubmit}>
                  Հաստատել պատվերը • {formatAMD(total)}
                </button>

                <p className="gz-coTiny">
                  Սեղմելով «Հաստատել պատվերը»՝ դու համաձայնվում ես պատվերի պայմաններին։
                </p>
              </section>
            </form>

            {/* RIGHT: SUMMARY */}
            <aside className="gz-coSummary">
              <div className="gz-coSummaryCard">
                <h2 className="gz-coH2">Ամփոփում</h2>

                <div className="gz-items">
                  {cart.map((it) => (
                    <div className="gz-line" key={it.id}>
                      <div className="gz-lineLeft">
                        <div className="gz-lineName">{it.name}</div>
                        <div className="gz-lineMeta">
                          {it.unit} • {it.qty} հատ
                        </div>
                      </div>
                      <div className="gz-lineRight">{formatAMD(it.price * it.qty)}</div>
                    </div>
                  ))}
                </div>

                <div className="gz-divider" />

                <div className="gz-sumRow">
                  <span>Ենթագումար</span>
                  <span>{formatAMD(subtotal)}</span>
                </div>

                <div className="gz-sumRow">
                  <span>Առաքում</span>
                  <span>
                    {mode === "pickup"
                      ? "—"
                      : deliveryFee === 0
                      ? "Անվճար"
                      : formatAMD(deliveryFee)}
                  </span>
                </div>

                <div className="gz-divider" />

                <div className="gz-sumRow gz-sumRow--total">
                  <span>Ընդհանուր</span>
                  <span>{formatAMD(total)}</span>
                </div>

                <div className="gz-coBox">
                  <div className="gz-coBoxTitle">Ստացման ձև</div>
                  <div className="gz-coBoxText">
                    {mode === "delivery" ? "Առաքում" : "Pickup"} • {date} • {time}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}
