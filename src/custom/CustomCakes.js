import React, { useMemo, useState } from "react";

const initialForm = {
  fullName: "",
  phone: "",
  email: "",
  preferredContact: "Call",

  orderDate: "",
  orderTime: "",
  fulfillment: "Delivery",

  productType: "Cake",
  size: "Medium",
  servings: "10–12",

  baseFlavor: "Vanilla",
  filling: "Cream cheese",
  allergies: {
    nuts: false,
    lactose: false,
    egg: false,
    gluten: false,
  },

  theme: "",
  inscription: "",
  designLink: "",
  notes: "",

  budget: "25–40k AMD",
  agree: false,
};

function isValidPhone(phone) {
  // Simple: digits + optional + and spaces
  const cleaned = phone.replace(/[^\d+]/g, "");
  // Accept +374XXXXXXXX or 0XXXXXXXX-ish lengths
  return cleaned.length >= 8 && cleaned.length <= 16;
}

function isFutureOrToday(dateStr) {
  if (!dateStr) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const d = new Date(dateStr);
  return d >= today;
}

export default function CustomCakes() {
  const [step, setStep] = useState(1); // 1..3
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "" });

  const minDate = useMemo(() => {
    const d = new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  }, []);

  function setField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function setAllergy(key, value) {
    setForm((prev) => ({ ...prev, allergies: { ...prev.allergies, [key]: value } }));
  }

  function validate(currentStep = step) {
    const e = {};

    // Step 1: Order basics
    if (currentStep === 1) {
      if (!form.orderDate) e.orderDate = "Խնդրում եմ ընտրիր պատվերի օրը։";
      else if (!isFutureOrToday(form.orderDate)) e.orderDate = "Օրը չի կարող լինել անցյալում։";

      if (!form.productType) e.productType = "Ընտրիր պատվերի տեսակը։";
      if (!form.size) e.size = "Ընտրիր չափը։";
      if (!form.servings) e.servings = "Ընտրիր մարդկանց քանակը։";
      if (!form.baseFlavor) e.baseFlavor = "Ընտրիր բազային համը։";
    }

    // Step 2: Design
    if (currentStep === 2) {
      if (!form.theme.trim()) e.theme = "Գրիր թեման կամ գունային պատկերացումը։";
      if (form.inscription.length > 40)
        e.inscription = "Մակագրությունը թող լինի մինչև 40 նիշ։";
      if (form.designLink && !/^https?:\/\//i.test(form.designLink))
        e.designLink = "Եթե հղում ես տալիս՝ սկսիր http:// կամ https://";
    }

    // Step 3: Contact & confirm
    if (currentStep === 3) {
      if (!form.fullName.trim()) e.fullName = "Գրիր անուն-ազգանունը։";
      if (!form.phone.trim()) e.phone = "Գրիր հեռախոսահամարը։";
      else if (!isValidPhone(form.phone)) e.phone = "Հեռախոսահամարը սխալ է։";

      if (form.email && !/^\S+@\S+\.\S+$/.test(form.email))
        e.email = "Email-ը սխալ է։";

      if (!form.agree) e.agree = "Պետք է համաձայնվել պատվերի պայմաններին։";
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function nextStep() {
    const ok = validate(step);
    if (!ok) return;
    setStep((s) => Math.min(3, s + 1));
    setStatus({ type: "idle", message: "" });
  }

  function prevStep() {
    setStep((s) => Math.max(1, s - 1));
    setStatus({ type: "idle", message: "" });
  }

  async function onSubmit(e) {
    e.preventDefault();
    const ok = validate(3);
    if (!ok) return;

    // Demo submit (replace with your API/Supabase call)
    try {
      setStatus({ type: "loading", message: "Ուղարկվում է…" });

      // simulate request
      await new Promise((r) => setTimeout(r, 700));

      setStatus({
        type: "success",
        message: "Շնորհակալություն։ Մենք շուտով կկապվենք քեզ հետ՝ պատվերը հաստատելու համար։",
      });

      // optional reset:
      // setForm(initialForm); setStep(1);

      // You can log:
      // console.log("Custom cake order:", form);
    } catch (err) {
      setStatus({
        type: "error",
        message: "Չստացվեց ուղարկել։ Խնդրում եմ փորձիր կրկին կամ կապ հաստատիր մեզ հետ։",
      });
    }
  }

  return (
    <div className="cc-page">
      {/* HEADER STRIP (optional) */}
      <div className="cc-topbar">
        <div className="cc-container cc-topbar-inner">
          <div className="cc-brand">
            <span className="cc-logoMark">G</span>
            <span className="cc-brandName">GlaZur</span>
          </div>
          <div className="cc-topbarActions">
            <a className="cc-link" href="#form">Լրացնել ձևը</a>
            <a className="cc-link" href="#faq">FAQ</a>
            <a className="cc-pill" href="tel:+37400000000">Զանգել</a>
          </div>
        </div>
      </div>

      {/* HERO */}
      <header className="cc-hero">
        <div className="cc-container cc-hero-grid">
          <div className="cc-hero-left">
            <p className="cc-badge">Պատվերով • Թարմ • Նուրբ</p>
            <h1 className="cc-title">Պատվերով տորթեր՝ քո գաղափարով</h1>
            <p className="cc-subtitle">
              Ծնունդ, նշանադրություն, հարսանիք կամ պարզապես հատուկ օր։
              Ասա՝ ինչ ես պատկերացնում, մենք կպատրաստենք տորթը՝ թեմայով, գույնով,
              չափով և մակագրությամբ։
            </p>
            <div className="cc-hero-cta">
              <a className="cc-btn cc-btn-primary" href="#form">
                Լրացնել պատվերի ձևը
              </a>
              <a className="cc-btn cc-btn-ghost" href="#examples">
                Տեսնել օրինակներ
              </a>
            </div>
            <div className="cc-hero-note">
              ✅ Նախապես պատվեր՝ ցանկալի է <strong>2–5 օր առաջ</strong> (բարդ դիզայնների համար՝ ավելի շուտ)
            </div>
          </div>

          <div className="cc-hero-right" aria-label="Decorative card">
            <div className="cc-hero-card">
              <div className="cc-hero-cardTop">
                <div className="cc-hero-cardIcon">🍰</div>
                <div>
                  <div className="cc-hero-cardTitle">Արագ ամրագրում</div>
                  <div className="cc-hero-cardText">Լրացրու ձևը 2 րոպեում</div>
                </div>
              </div>
              <div className="cc-hero-stats">
                <div className="cc-stat">
                  <div className="cc-statVal">Delivery</div>
                  <div className="cc-statLbl">կամ Pickup</div>
                </div>
                <div className="cc-stat">
                  <div className="cc-statVal">Soft</div>
                  <div className="cc-statLbl">business style</div>
                </div>
                <div className="cc-stat">
                  <div className="cc-statVal">2–5 օր</div>
                  <div className="cc-statLbl">նախապատրաստում</div>
                </div>
              </div>

              <div className="cc-hero-mini">
                <div className="cc-miniLine" />
                <p>
                  Խորհուրդ․ Եթե ունես ցանկալի դիզայնի նկար կամ հղում՝ ավելացրու
                  ձևում՝ ավելի արագ համաձայնեցման համար։
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* PROCESS */}
      <section className="cc-section">
        <div className="cc-container">
          <div className="cc-sectionHead">
            <h2 className="cc-h2">Ինչպես անել պատվերը</h2>
            <p className="cc-muted">
              Պարզ գործընթաց՝ հստակ քայլերով։ Մենք կապ ենք հաստատում ու համաձայնեցնում ամեն ինչ։
            </p>
          </div>

          <div className="cc-steps">
            <div className="cc-stepCard">
              <div className="cc-stepNum">1</div>
              <div className="cc-stepTitle">Լրացրու ձևը</div>
              <div className="cc-stepText">Չափ, համ, թեմա, օր, տարբերակ՝ առաքում կամ pickup</div>
            </div>
            <div className="cc-stepCard">
              <div className="cc-stepNum">2</div>
              <div className="cc-stepTitle">Մենք կապ ենք հաստատում</div>
              <div className="cc-stepText">Ճշտում ենք մանրամասները ու առաջարկում տարբերակներ</div>
            </div>
            <div className="cc-stepCard">
              <div className="cc-stepNum">3</div>
              <div className="cc-stepTitle">Հաստատում</div>
              <div className="cc-stepText">Ամրագրում ենք պատվերը (եթե պետք է՝ նախավճար)</div>
            </div>
            <div className="cc-stepCard">
              <div className="cc-stepNum">4</div>
              <div className="cc-stepTitle">Պատրաստում ու հանձնում</div>
              <div className="cc-stepText">Թարմ պատրաստված՝ ճիշտ ժամին, Delivery կամ Pickup</div>
            </div>
          </div>
        </div>
      </section>

      {/* FORM */}
      <section className="cc-section cc-section-soft" id="form">
        <div className="cc-container">
          <div className="cc-sectionHead">
            <h2 className="cc-h2">Պատվերի ձև</h2>
            <p className="cc-muted">
              Լրացրու տվյալները, մենք կկապվենք՝ հաստատելու և վերջնական առաջարկ ուղարկելու համար։
            </p>
          </div>

          <div className="cc-formShell">
            <div className="cc-stepper" role="navigation" aria-label="Form steps">
              <button
                type="button"
                className={`cc-stepperItem ${step === 1 ? "is-active" : ""} ${step > 1 ? "is-done" : ""}`}
                onClick={() => setStep(1)}
              >
                <span className="cc-stepperDot">1</span>
                <span className="cc-stepperText">Պատվերի տվյալներ</span>
              </button>
              <button
                type="button"
                className={`cc-stepperItem ${step === 2 ? "is-active" : ""} ${step > 2 ? "is-done" : ""}`}
                onClick={() => step >= 2 && setStep(2)}
                disabled={step < 2}
                aria-disabled={step < 2}
              >
                <span className="cc-stepperDot">2</span>
                <span className="cc-stepperText">Դիզայն & թեմա</span>
              </button>
              <button
                type="button"
                className={`cc-stepperItem ${step === 3 ? "is-active" : ""}`}
                onClick={() => step >= 3 && setStep(3)}
                disabled={step < 3}
                aria-disabled={step < 3}
              >
                <span className="cc-stepperDot">3</span>
                <span className="cc-stepperText">Կոնտակտ & հաստատում</span>
              </button>
            </div>

            <form className="cc-form" onSubmit={onSubmit}>
              {status.type !== "idle" && (
                <div className={`cc-alert ${status.type}`}>
                  <span className="cc-alertDot" />
                  <span>{status.message}</span>
                </div>
              )}

              {step === 1 && (
                <div className="cc-grid">
                  <div className="cc-card">
                    <h3 className="cc-h3">Օր և տարբերակ</h3>
                    <div className="cc-fields">
                      <div className="cc-field">
                        <label>Պատվերի օր *</label>
                        <input
                          type="date"
                          value={form.orderDate}
                          min={minDate}
                          onChange={(e) => setField("orderDate", e.target.value)}
                        />
                        {errors.orderDate && <p className="cc-error">{errors.orderDate}</p>}
                      </div>

                      <div className="cc-field">
                        <label>Ժամ (optional)</label>
                        <input
                          type="time"
                          value={form.orderTime}
                          onChange={(e) => setField("orderTime", e.target.value)}
                        />
                      </div>

                      <div className="cc-field">
                        <label>Տարբերակ *</label>
                        <select
                          value={form.fulfillment}
                          onChange={(e) => setField("fulfillment", e.target.value)}
                        >
                          <option value="Delivery">Առաքում (Delivery)</option>
                          <option value="Pickup">Խանութից վերցնել (Pickup)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="cc-card">
                    <h3 className="cc-h3">Տորթի պարամետրեր</h3>
                    <div className="cc-fields">
                      <div className="cc-field">
                        <label>Տեսակ *</label>
                        <select
                          value={form.productType}
                          onChange={(e) => setField("productType", e.target.value)}
                        >
                          <option value="Cake">Տորթ</option>
                          <option value="Cupcakes">Cupcakes</option>
                          <option value="Mini cakes">Mini cakes</option>
                        </select>
                        {errors.productType && <p className="cc-error">{errors.productType}</p>}
                      </div>

                      <div className="cc-field">
                        <label>Չափ *</label>
                        <select value={form.size} onChange={(e) => setField("size", e.target.value)}>
                          <option value="Small">Փոքր</option>
                          <option value="Medium">Միջին</option>
                          <option value="Large">Մեծ</option>
                        </select>
                        {errors.size && <p className="cc-error">{errors.size}</p>}
                      </div>

                      <div className="cc-field">
                        <label>Մարդկանց քանակ *</label>
                        <select
                          value={form.servings}
                          onChange={(e) => setField("servings", e.target.value)}
                        >
                          <option value="6–8">6–8</option>
                          <option value="10–12">10–12</option>
                          <option value="14–16">14–16</option>
                          <option value="18–20">18–20</option>
                          <option value="20+">20+</option>
                        </select>
                        {errors.servings && <p className="cc-error">{errors.servings}</p>}
                      </div>
                    </div>
                  </div>

                  <div className="cc-card">
                    <h3 className="cc-h3">Համեր & ալերգիաներ</h3>
                    <div className="cc-fields">
                      <div className="cc-field">
                        <label>Բազային համ *</label>
                        <select
                          value={form.baseFlavor}
                          onChange={(e) => setField("baseFlavor", e.target.value)}
                        >
                          <option value="Vanilla">Վանիլ</option>
                          <option value="Chocolate">Շոկոլադ</option>
                          <option value="Red Velvet">Red Velvet</option>
                          <option value="Caramel">Կարամել</option>
                          <option value="Berry">Մրգային (ելակ/ազնվամորի)</option>
                        </select>
                        {errors.baseFlavor && <p className="cc-error">{errors.baseFlavor}</p>}
                      </div>

                      <div className="cc-field">
                        <label>Լցոն/կրեմ (optional)</label>
                        <select value={form.filling} onChange={(e) => setField("filling", e.target.value)}>
                          <option value="Cream cheese">Պանրային կրեմ</option>
                          <option value="Chocolate ganache">Շոկոլադե գանաշ</option>
                          <option value="Mousse">Մուս</option>
                          <option value="Fruit layer">Մրգային շերտ</option>
                          <option value="No filling">Առանց լցոնի</option>
                        </select>
                      </div>

                      <div className="cc-field">
                        <label>Ալերգիաներ</label>
                        <div className="cc-checkGrid">
                          <label className="cc-check">
                            <input
                              type="checkbox"
                              checked={form.allergies.nuts}
                              onChange={(e) => setAllergy("nuts", e.target.checked)}
                            />
                            <span>Ընկույզ</span>
                          </label>
                          <label className="cc-check">
                            <input
                              type="checkbox"
                              checked={form.allergies.lactose}
                              onChange={(e) => setAllergy("lactose", e.target.checked)}
                            />
                            <span>Լակտոզա</span>
                          </label>
                          <label className="cc-check">
                            <input
                              type="checkbox"
                              checked={form.allergies.egg}
                              onChange={(e) => setAllergy("egg", e.target.checked)}
                            />
                            <span>Ձու</span>
                          </label>
                          <label className="cc-check">
                            <input
                              type="checkbox"
                              checked={form.allergies.gluten}
                              onChange={(e) => setAllergy("gluten", e.target.checked)}
                            />
                            <span>Գլյուտեն</span>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="cc-grid">
                  <div className="cc-card">
                    <h3 className="cc-h3">Թեմա & գույներ</h3>
                    <div className="cc-fields">
                      <div className="cc-field">
                        <label>Թեմա/գույն *</label>
                        <input
                          type="text"
                          placeholder="Օր․ սպիտակ/ոսկեգույն, minimal, flowers…"
                          value={form.theme}
                          onChange={(e) => setField("theme", e.target.value)}
                        />
                        {errors.theme && <p className="cc-error">{errors.theme}</p>}
                      </div>

                      <div className="cc-field">
                        <label>Մակագրություն տորթի վրա (optional)</label>
                        <input
                          type="text"
                          placeholder="Օր․ Happy Birthday Mari!"
                          value={form.inscription}
                          onChange={(e) => setField("inscription", e.target.value)}
                        />
                        <div className="cc-helpRow">
                          <span className="cc-help">Մինչև 40 նիշ</span>
                          <span className="cc-counter">{form.inscription.length}/40</span>
                        </div>
                        {errors.inscription && <p className="cc-error">{errors.inscription}</p>}
                      </div>

                      <div className="cc-field">
                        <label>Դիզայնի հղում (optional)</label>
                        <input
                          type="url"
                          placeholder="https://..."
                          value={form.designLink}
                          onChange={(e) => setField("designLink", e.target.value)}
                        />
                        {errors.designLink && <p className="cc-error">{errors.designLink}</p>}
                      </div>

                      <div className="cc-field">
                        <label>Հատուկ նշումներ (optional)</label>
                        <textarea
                          placeholder="Օր․ 2 շերտ, ավելի քիչ քաղցր, առանց ընկույզի…"
                          value={form.notes}
                          onChange={(e) => setField("notes", e.target.value)}
                          rows={5}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="cc-card cc-card-side">
                    <h3 className="cc-h3">Բյուջե</h3>
                    <p className="cc-muted">
                      Սա օգնում է առաջարկը արագ ձևավորել։ Վերջնական գինը կախված է չափից և դիզայնից։
                    </p>

                    <div className="cc-fields">
                      <div className="cc-field">
                        <label>Budget range</label>
                        <select value={form.budget} onChange={(e) => setField("budget", e.target.value)}>
                          <option value="15–25k AMD">15–25k AMD</option>
                          <option value="25–40k AMD">25–40k AMD</option>
                          <option value="40–70k AMD">40–70k AMD</option>
                          <option value="70k+ AMD">70k+ AMD</option>
                        </select>
                      </div>
                    </div>

                    <div className="cc-infoBox">
                      <div className="cc-infoTitle">Գինը կախված է</div>
                      <ul className="cc-ul">
                        <li>Չափից/քաշից</li>
                        <li>Դիզայնի բարդությունից</li>
                        <li>Օգտագործվող նյութերից</li>
                        <li>Պատվերի ժամկետից</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="cc-grid">
                  <div className="cc-card">
                    <h3 className="cc-h3">Կոնտակտային տվյալներ</h3>
                    <div className="cc-fields">
                      <div className="cc-field">
                        <label>Անուն, Ազգանուն *</label>
                        <input
                          type="text"
                          value={form.fullName}
                          onChange={(e) => setField("fullName", e.target.value)}
                        />
                        {errors.fullName && <p className="cc-error">{errors.fullName}</p>}
                      </div>

                      <div className="cc-field">
                        <label>Հեռախոսահամար *</label>
                        <input
                          type="tel"
                          placeholder="+374 .. .. .. .."
                          value={form.phone}
                          onChange={(e) => setField("phone", e.target.value)}
                        />
                        {errors.phone && <p className="cc-error">{errors.phone}</p>}
                      </div>

                      <div className="cc-field">
                        <label>Email (optional)</label>
                        <input
                          type="email"
                          placeholder="name@email.com"
                          value={form.email}
                          onChange={(e) => setField("email", e.target.value)}
                        />
                        {errors.email && <p className="cc-error">{errors.email}</p>}
                      </div>

                      <div className="cc-field">
                        <label>Ինչպես կապվենք</label>
                        <select
                          value={form.preferredContact}
                          onChange={(e) => setField("preferredContact", e.target.value)}
                        >
                          <option value="Call">Զանգ</option>
                          <option value="WhatsApp">WhatsApp</option>
                          <option value="Instagram">Instagram DM</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="cc-card cc-card-side">
                    <h3 className="cc-h3">Ստուգում & հաստատում</h3>

                    <div className="cc-summary">
                      <div className="cc-summaryRow">
                        <span>Օր</span>
                        <strong>{form.orderDate || "—"}</strong>
                      </div>
                      <div className="cc-summaryRow">
                        <span>Տարբերակ</span>
                        <strong>{form.fulfillment}</strong>
                      </div>
                      <div className="cc-summaryRow">
                        <span>Տեսակ</span>
                        <strong>{form.productType}</strong>
                      </div>
                      <div className="cc-summaryRow">
                        <span>Չափ</span>
                        <strong>{form.size}</strong>
                      </div>
                      <div className="cc-summaryRow">
                        <span>Servings</span>
                        <strong>{form.servings}</strong>
                      </div>
                      <div className="cc-summaryRow">
                        <span>Համ</span>
                        <strong>{form.baseFlavor}</strong>
                      </div>
                      <div className="cc-summaryRow">
                        <span>Թեմա</span>
                        <strong>{form.theme || "—"}</strong>
                      </div>
                      <div className="cc-summaryRow">
                        <span>Budget</span>
                        <strong>{form.budget}</strong>
                      </div>
                    </div>

                    <label className="cc-check cc-check-agree">
                      <input
                        type="checkbox"
                        checked={form.agree}
                        onChange={(e) => setField("agree", e.target.checked)}
                      />
                      <span>Համաձայն եմ պատվերի պայմաններին *</span>
                    </label>
                    {errors.agree && <p className="cc-error">{errors.agree}</p>}

                    <button
                      className="cc-btn cc-btn-primary cc-submit"
                      type="submit"
                      disabled={status.type === "loading"}
                    >
                      {status.type === "loading" ? "Ուղարկվում է…" : "Ուղարկել պատվերը"}
                    </button>

                    <p className="cc-muted cc-small">
                      Ուղարկելուց հետո մենք կկապվենք՝ պատվերը հաստատելու համար։
                    </p>
                  </div>
                </div>
              )}

              <div className="cc-nav">
                <button type="button" className="cc-btn cc-btn-ghost" onClick={prevStep} disabled={step === 1}>
                  Հետ
                </button>

                {step < 3 ? (
                  <button type="button" className="cc-btn cc-btn-primary" onClick={nextStep}>
                    Հաջորդը
                  </button>
                ) : (
                  <button type="button" className="cc-btn cc-btn-ghost" onClick={() => { setStep(1); setErrors({}); }}>
                    Լրացնել նորից
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* EXAMPLES */}
      <section className="cc-section" id="examples">
        <div className="cc-container">
          <div className="cc-sectionHead">
            <h2 className="cc-h2">Օրինակներ</h2>
            <p className="cc-muted">
              Եթե ունես նման ոճի դիզայն՝ ուղարկիր հղումով ձևի մեջ։
            </p>
          </div>

          <div className="cc-gallery">
            <div className="cc-ph" />
            <div className="cc-ph" />
            <div className="cc-ph" />
            <div className="cc-ph" />
            <div className="cc-ph" />
            <div className="cc-ph" />
          </div>

          <div className="cc-ctaRow">
            <a className="cc-btn cc-btn-primary" href="#form">Պատվիրել հիմա</a>
            <a className="cc-btn cc-btn-ghost" href="https://instagram.com/" target="_blank" rel="noreferrer">
              Դիտել Instagram-ում
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="cc-section cc-section-soft" id="faq">
        <div className="cc-container">
          <div className="cc-sectionHead">
            <h2 className="cc-h2">FAQ</h2>
            <p className="cc-muted">Հաճախ տրվող հարցեր՝ արագ պատասխաններով։</p>
          </div>

          <div className="cc-faq">
            <details className="cc-faqItem">
              <summary>Քանի օր առաջ պետք է պատվիրեմ?</summary>
              <p>Լավ է 2–5 օր առաջ։ Բարդ դիզայնների համար՝ ավելի շուտ։</p>
            </details>
            <details className="cc-faqItem">
              <summary>Կարո՞ղ եմ նկար/հղում ուղարկել որպես օրինակ</summary>
              <p>Այո։ Դիր հղումը ձևում կամ ուղարկիր Instagram DM-ով։</p>
            </details>
            <details className="cc-faqItem">
              <summary>Կա՞ առաքում</summary>
              <p>Այո, կա Delivery (կախված հասցեից/ժամից) կամ Pickup խանութից։</p>
            </details>
            <details className="cc-faqItem">
              <summary>Կարո՞ղ եք առանց ալերգենների տարբերակ անել</summary>
              <p>Նշիր ձևում, և մենք կասենք հնարավոր տարբերակները՝ ըստ բաղադրիչների։</p>
            </details>
            <details className="cc-faqItem">
              <summary>Ինչպե՞ս է պատվերը հաստատվում</summary>
              <p>Մենք կապ ենք հաստատում, ճշտում ենք մանրամասները, ապա հաստատում ենք պատվերը։</p>
            </details>
          </div>

          <div className="cc-contactStrip">
            <div>
              <div className="cc-contactTitle">Արագ կապ</div>
              <div className="cc-muted">Եթե շտապ է՝ գրիր կամ զանգի՛ր։</div>
            </div>
            <div className="cc-contactActions">
              <a className="cc-pill" href="tel:+37400000000">Զանգել</a>
              <a className="cc-pill cc-pill-ghost" href="https://instagram.com/" target="_blank" rel="noreferrer">
                Instagram DM
              </a>
              <a className="cc-pill cc-pill-ghost" href="https://wa.me/" target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
