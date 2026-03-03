import React, { useMemo, useState } from "react";

const initialForm = {
  fullName: "",
  phone: "",
  email: "",
  preferredContact: "call",

  orderDate: "",
  orderTime: "",
  fulfillment: "delivery",

  productType: "cake",
  size: "medium",
  servings: "10-12",

  baseFlavor: "vanilla",
  filling: "cream-cheese",
  allergies: [],

  themeColors: "",
  inscription: "",
  designLink: "",
  notes: "",

  budget: "25-40",
  termsAccepted: false,
};

function clampText(v, max) {
  return (v || "").slice(0, max);
}

function formatPhone(v) {
  // simple formatting: keeps digits + + only
  const cleaned = v.replace(/[^\d+]/g, "");
  return cleaned.slice(0, 16);
}

export default function CustomCakesPage() {
  const [step, setStep] = useState(1); // 1..3
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: "idle", message: "" });

  const maxStep = 3;

  const stepTitles = useMemo(
    () => ({
      1: "Տորթի տվյալներ",
      2: "Դիզայն և թեմա",
      3: "Կոնտակտ և հաստատում",
    }),
    []
  );

  const progress = useMemo(() => Math.round((step / maxStep) * 100), [step]);

  function updateField(name, value) {
    setForm((p) => ({ ...p, [name]: value }));
  }

  function toggleAllergy(value) {
    setForm((p) => {
      const has = p.allergies.includes(value);
      const next = has ? p.allergies.filter((x) => x !== value) : [...p.allergies, value];
      return { ...p, allergies: next };
    });
  }

  function goToStep(nextStep) {
    const bounded = Math.max(1, Math.min(maxStep, nextStep));
    setStep(bounded);
    setStatus({ type: "idle", message: "" });
  }

  function validateStep(s) {
    // Minimal validations for each step
    if (s === 1) {
      if (!form.orderDate) return "Խնդրում եմ ընտրեք պատվերի օրը։";
      return null;
    }
    if (s === 2) {
      // no hard required fields here
      return null;
    }
    if (s === 3) {
      if (!form.fullName.trim()) return "Խնդրում եմ լրացրեք անունը։";
      if (!form.phone.trim()) return "Խնդրում եմ լրացրեք հեռախոսահամարը։";
      if (!form.termsAccepted) return "Խնդրում եմ հաստատեք պատվերի պայմանների համաձայնությունը։";
      return null;
    }
    return null;
  }

  function handleNext() {
    const err = validateStep(step);
    if (err) {
      setStatus({ type: "error", message: err });
      return;
    }
    goToStep(step + 1);
  }

  function handleBack() {
    goToStep(step - 1);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const err = validateStep(3);
    if (err) {
      setStatus({ type: "error", message: err });
      return;
    }

    // ✅ Replace with your backend call (Supabase/Firebase/REST).
    // For now: simulate success
    setStatus({ type: "loading", message: "Ուղարկվում է..." });

    try {
      await new Promise((r) => setTimeout(r, 600));

      console.log("Custom cake order:", form);

      setStatus({
        type: "success",
        message: "Շնորհակալություն։ Մենք կկապվենք ձեզ հետ ամենաշուտը՝ պատվերը հաստատելու համար։",
      });
      setForm(initialForm);
      setStep(1);
    } catch (error) {
      setStatus({
        type: "error",
        message: "Ինչ-որ բան սխալ գնաց։ Խնդրում եմ փորձեք կրկին կամ կապվեք մեզ հետ։",
      });
    }
  }

  return (
    <div className="cc-page">
      {/* HERO */}
      <section className="cc-hero">
        <div className="cc-container cc-heroGrid">
          <div className="cc-heroText">
            <p className="cc-badge">GlaZur • Պատվերով</p>
            <h1 className="cc-h1">Պատվերով տորթեր՝ քո գաղափարով</h1>
            <p className="cc-subtitle">
              Ծնունդ, նշանադրություն, հարսանիք կամ հատուկ օր։ Ասա՝ ինչ ես պատկերացնում,
              մենք կպատրաստենք տորթը՝ թեմայով, գույնով, չափով և մակագրությամբ։
            </p>

            <div className="cc-heroActions">
              <a className="cc-btn cc-btnPrimary" href="#order-form">
                Լրացնել պատվերի ձևը
              </a>
              <a className="cc-btn cc-btnGhost" href="#faq">
                Տեսնել FAQ
              </a>
            </div>

            <div className="cc-quickInfo">
              <div className="cc-quickCard">
                <span className="cc-quickTitle">Պատվեր</span>
                <span className="cc-quickText">ցանկալի է 2–5 օր առաջ</span>
              </div>
              <div className="cc-quickCard">
                <span className="cc-quickTitle">Տարբերակ</span>
                <span className="cc-quickText">առաքում կամ pickup</span>
              </div>
              <div className="cc-quickCard">
                <span className="cc-quickTitle">Հաստատում</span>
                <span className="cc-quickText">զանգ/WhatsApp/IG</span>
              </div>
            </div>
          </div>

          <div className="cc-heroPanel">
            <div className="cc-panelInner">
              <h3 className="cc-panelTitle">Ինչպես ենք աշխատում</h3>
              <ol className="cc-steps">
                <li>
                  <span className="cc-stepNum">1</span>
                  <div>
                    <p className="cc-stepTitle">Լրացրու ձևը</p>
                    <p className="cc-stepText">Չափ, համ, թեմա, օր, հասցե</p>
                  </div>
                </li>
                <li>
                  <span className="cc-stepNum">2</span>
                  <div>
                    <p className="cc-stepTitle">Մենք կապ ենք հաստատում</p>
                    <p className="cc-stepText">Ճշտում ենք մանրամասները, տալիս առաջարկ</p>
                  </div>
                </li>
                <li>
                  <span className="cc-stepNum">3</span>
                  <div>
                    <p className="cc-stepTitle">Հաստատում</p>
                    <p className="cc-stepText">Եթե պետք է՝ նախավճար, վերջնականացում</p>
                  </div>
                </li>
                <li>
                  <span className="cc-stepNum">4</span>
                  <div>
                    <p className="cc-stepTitle">Պատրաստում և հանձնում</p>
                    <p className="cc-stepText">Առաքում կամ pickup՝ ժամանակին</p>
                  </div>
                </li>
              </ol>

              <div className="cc-divider" />

              <div className="cc-pricingHint">
                <p className="cc-pricingTitle">Գինը ինչից է կախված</p>
                <p className="cc-pricingText">
                  Չափից/քաշից, դիզայնի բարդությունից, նյութերից և ժամկետից։ Հաստատելուց առաջ
                  ձեզ կուղարկենք ճշգրիտ առաջարկ։
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FORM */}
      <section className="cc-section" id="order-form">
        <div className="cc-container">
          <div className="cc-sectionHeader">
            <h2 className="cc-h2">Պատվերի ձև</h2>
            <p className="cc-muted">
              Լրացրու հնարավորինս մանրամասն․ դա օգնում է արագ հաստատել պատվերը։
            </p>
          </div>

          <div className="cc-formWrap">
            <div className="cc-stepper">
              <div className="cc-stepperTop">
                <div className="cc-stepperTitle">
                  Քայլ {step} / {maxStep}: <span>{stepTitles[step]}</span>
                </div>
                <div className="cc-progress" aria-label="progress">
                  <div className="cc-progressBar" style={{ width: `${progress}%` }} />
                </div>
              </div>

              <div className="cc-stepperPills" role="tablist" aria-label="form steps">
                {[1, 2, 3].map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={`cc-pill ${step === s ? "isActive" : ""}`}
                    onClick={() => goToStep(s)}
                  >
                    {s}. {stepTitles[s]}
                  </button>
                ))}
              </div>
            </div>

            <form className="cc-form" onSubmit={handleSubmit}>
              {status.type !== "idle" && (
                <div
                  className={`cc-alert ${
                    status.type === "success"
                      ? "isSuccess"
                      : status.type === "error"
                      ? "isError"
                      : "isLoading"
                  }`}
                  role="status"
                >
                  {status.message}
                </div>
              )}

              {step === 1 && (
                <div className="cc-grid">
                  <div className="cc-card">
                    <h3 className="cc-cardTitle">Պատվերի մանրամասներ</h3>

                    <div className="cc-row">
                      <label className="cc-label">
                        Պատվերի օր <span className="cc-required">*</span>
                        <input
                          className="cc-input"
                          type="date"
                          value={form.orderDate}
                          onChange={(e) => updateField("orderDate", e.target.value)}
                          required
                        />
                      </label>

                      <label className="cc-label">
                        Ժամ (optional)
                        <input
                          className="cc-input"
                          type="time"
                          value={form.orderTime}
                          onChange={(e) => updateField("orderTime", e.target.value)}
                        />
                      </label>
                    </div>

                    <div className="cc-row">
                      <label className="cc-label">
                        Տարբերակ
                        <select
                          className="cc-input"
                          value={form.fulfillment}
                          onChange={(e) => updateField("fulfillment", e.target.value)}
                        >
                          <option value="delivery">Առաքում</option>
                          <option value="pickup">Pickup (խանութից վերցնել)</option>
                        </select>
                      </label>

                      <label className="cc-label">
                        Տեսակ
                        <select
                          className="cc-input"
                          value={form.productType}
                          onChange={(e) => updateField("productType", e.target.value)}
                        >
                          <option value="cake">Տորթ</option>
                          <option value="cupcakes">Cupcakes</option>
                          <option value="mini">Mini cakes</option>
                        </select>
                      </label>
                    </div>

                    <div className="cc-row">
                      <label className="cc-label">
                        Չափ
                        <select
                          className="cc-input"
                          value={form.size}
                          onChange={(e) => updateField("size", e.target.value)}
                        >
                          <option value="small">Փոքր</option>
                          <option value="medium">Միջին</option>
                          <option value="large">Մեծ</option>
                        </select>
                      </label>

                      <label className="cc-label">
                        Մարդկանց քանակ
                        <select
                          className="cc-input"
                          value={form.servings}
                          onChange={(e) => updateField("servings", e.target.value)}
                        >
                          <option value="6-8">6–8</option>
                          <option value="10-12">10–12</option>
                          <option value="14-16">14–16</option>
                          <option value="18-20">18–20</option>
                          <option value="20+">20+</option>
                        </select>
                      </label>
                    </div>
                  </div>

                  <div className="cc-card">
                    <h3 className="cc-cardTitle">Համեր և ալերգիաներ</h3>

                    <label className="cc-label">
                      Բազային համ
                      <select
                        className="cc-input"
                        value={form.baseFlavor}
                        onChange={(e) => updateField("baseFlavor", e.target.value)}
                      >
                        <option value="vanilla">Վանիլ</option>
                        <option value="chocolate">Շոկոլադ</option>
                        <option value="red-velvet">Red Velvet</option>
                        <option value="caramel">Կարամել</option>
                        <option value="berry">Մրգային (ելակ/ազնվամորի)</option>
                      </select>
                    </label>

                    <label className="cc-label">
                      Լցոն / կրեմ (optional)
                      <select
                        className="cc-input"
                        value={form.filling}
                        onChange={(e) => updateField("filling", e.target.value)}
                      >
                        <option value="cream-cheese">Պանրային կրեմ</option>
                        <option value="ganache">Շոկոլադե գանաշ</option>
                        <option value="mousse">Մուս</option>
                        <option value="fruit-layer">Մրգային շերտ</option>
                        <option value="none">Չկա / չեմ կողմնորոշվել</option>
                      </select>
                    </label>

                    <fieldset className="cc-fieldset">
                      <legend className="cc-legend">Ալերգիաներ (նշիր եթե կա)</legend>
                      <div className="cc-checkGrid">
                        {[
                          { key: "nuts", label: "Ընկույզ" },
                          { key: "lactose", label: "Լակտոզա" },
                          { key: "eggs", label: "Ձու" },
                          { key: "gluten", label: "Գլյուտեն" },
                        ].map((a) => (
                          <label key={a.key} className="cc-check">
                            <input
                              type="checkbox"
                              checked={form.allergies.includes(a.key)}
                              onChange={() => toggleAllergy(a.key)}
                            />
                            <span>{a.label}</span>
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="cc-grid">
                  <div className="cc-card">
                    <h3 className="cc-cardTitle">Դիզայն և թեմա</h3>

                    <label className="cc-label">
                      Թեմա / գույներ (optional)
                      <input
                        className="cc-input"
                        type="text"
                        placeholder="օր․ Pink & Gold, minimal, flowers..."
                        value={form.themeColors}
                        onChange={(e) => updateField("themeColors", clampText(e.target.value, 80))}
                      />
                    </label>

                    <label className="cc-label">
                      Մակագրություն տորթի վրա (optional)
                      <input
                        className="cc-input"
                        type="text"
                        placeholder="օր․ Happy Birthday Mari!"
                        value={form.inscription}
                        onChange={(e) => updateField("inscription", clampText(e.target.value, 40))}
                      />
                      <span className="cc-help">{form.inscription.length}/40</span>
                    </label>

                    <label className="cc-label">
                      Դիզայնի նկար (link) (optional)
                      <input
                        className="cc-input"
                        type="url"
                        placeholder="https://..."
                        value={form.designLink}
                        onChange={(e) => updateField("designLink", clampText(e.target.value, 200))}
                      />
                      <span className="cc-help">
                        Կարող ես դնել Instagram post link կամ Pinterest link։
                      </span>
                    </label>

                    <label className="cc-label">
                      Հատուկ նշումներ (optional)
                      <textarea
                        className="cc-input cc-textarea"
                        placeholder="Հատուկ դեկոր, չափի մանրամասներ, նրբություններ..."
                        value={form.notes}
                        onChange={(e) => updateField("notes", clampText(e.target.value, 500))}
                      />
                      <span className="cc-help">{form.notes.length}/500</span>
                    </label>
                  </div>

                  <div className="cc-card">
                    <h3 className="cc-cardTitle">Բյուջե</h3>

                    <label className="cc-label">
                      Budget range
                      <select
                        className="cc-input"
                        value={form.budget}
                        onChange={(e) => updateField("budget", e.target.value)}
                      >
                        <option value="15-25">15–25k AMD</option>
                        <option value="25-40">25–40k AMD</option>
                        <option value="40-70">40–70k AMD</option>
                        <option value="70+">70k+ AMD</option>
                      </select>
                      <span className="cc-help">
                        Գինը կախված է չափից և դիզայնի բարդությունից։ Մենք կուղարկենք ճշգրիտ առաջարկ։
                      </span>
                    </label>

                    <div className="cc-noteBox">
                      <p className="cc-noteTitle">Խորհուրդ</p>
                      <p className="cc-noteText">
                        Եթե ուզում ես կոնկրետ դիզայն, ավելացրու link + գրիր ցանկալի գույները։ Դա
                        արագացնում է հաստատումը։
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="cc-grid">
                  <div className="cc-card">
                    <h3 className="cc-cardTitle">Կոնտակտային տվյալներ</h3>

                    <label className="cc-label">
                      Անուն, Ազգանուն <span className="cc-required">*</span>
                      <input
                        className="cc-input"
                        type="text"
                        placeholder="օր․ Mariam Hakobyan"
                        value={form.fullName}
                        onChange={(e) => updateField("fullName", clampText(e.target.value, 60))}
                        required
                      />
                    </label>

                    <div className="cc-row">
                      <label className="cc-label">
                        Հեռախոսահամար <span className="cc-required">*</span>
                        <input
                          className="cc-input"
                          type="tel"
                          placeholder="+374..."
                          value={form.phone}
                          onChange={(e) => updateField("phone", formatPhone(e.target.value))}
                          required
                        />
                      </label>

                      <label className="cc-label">
                        Email (optional)
                        <input
                          className="cc-input"
                          type="email"
                          placeholder="name@email.com"
                          value={form.email}
                          onChange={(e) => updateField("email", clampText(e.target.value, 80))}
                        />
                      </label>
                    </div>

                    <fieldset className="cc-fieldset">
                      <legend className="cc-legend">Ինչպես կապվենք</legend>
                      <div className="cc-radioGrid">
                        {[
                          { key: "call", label: "Զանգ" },
                          { key: "whatsapp", label: "WhatsApp" },
                          { key: "instagram", label: "Instagram DM" },
                        ].map((opt) => (
                          <label key={opt.key} className="cc-radio">
                            <input
                              type="radio"
                              name="preferredContact"
                              value={opt.key}
                              checked={form.preferredContact === opt.key}
                              onChange={(e) => updateField("preferredContact", e.target.value)}
                            />
                            <span>{opt.label}</span>
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <label className="cc-check cc-terms">
                      <input
                        type="checkbox"
                        checked={form.termsAccepted}
                        onChange={(e) => updateField("termsAccepted", e.target.checked)}
                      />
                      <span>
                        Համաձայն եմ պատվերի պայմաններին <span className="cc-required">*</span>
                      </span>
                    </label>
                  </div>

                  <div className="cc-card">
                    <h3 className="cc-cardTitle">Ամփոփում</h3>

                    <div className="cc-summary">
                      <div className="cc-summaryRow">
                        <span>Օր / Ժամ</span>
                        <strong>
                          {form.orderDate || "—"} {form.orderTime ? `• ${form.orderTime}` : ""}
                        </strong>
                      </div>
                      <div className="cc-summaryRow">
                        <span>Տարբերակ</span>
                        <strong>{form.fulfillment === "delivery" ? "Առաքում" : "Pickup"}</strong>
                      </div>
                      <div className="cc-summaryRow">
                        <span>Տեսակ</span>
                        <strong>
                          {form.productType === "cake"
                            ? "Տորթ"
                            : form.productType === "cupcakes"
                            ? "Cupcakes"
                            : "Mini cakes"}
                        </strong>
                      </div>
                      <div className="cc-summaryRow">
                        <span>Չափ / Servings</span>
                        <strong>
                          {form.size === "small" ? "Փոքր" : form.size === "medium" ? "Միջին" : "Մեծ"} •{" "}
                          {form.servings}
                        </strong>
                      </div>
                      <div className="cc-summaryRow">
                        <span>Համ</span>
                        <strong>{form.baseFlavor}</strong>
                      </div>
                      <div className="cc-summaryRow">
                        <span>Բյուջե</span>
                        <strong>
                          {form.budget === "15-25"
                            ? "15–25k"
                            : form.budget === "25-40"
                            ? "25–40k"
                            : form.budget === "40-70"
                            ? "40–70k"
                            : "70k+"}{" "}
                          AMD
                        </strong>
                      </div>

                      {form.inscription && (
                        <div className="cc-summaryRow">
                          <span>Մակագրություն</span>
                          <strong>{form.inscription}</strong>
                        </div>
                      )}

                      {form.allergies.length > 0 && (
                        <div className="cc-summaryRow">
                          <span>Ալերգիաներ</span>
                          <strong>{form.allergies.join(", ")}</strong>
                        </div>
                      )}
                    </div>

                    <div className="cc-noteBox">
                      <p className="cc-noteTitle">Ուշադրություն</p>
                      <p className="cc-noteText">
                        Մենք կկապվենք՝ մանրամասները հաստատելու և վերջնական գինը տալու համար։
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="cc-actions">
                <button
                  type="button"
                  className="cc-btn cc-btnGhost"
                  onClick={handleBack}
                  disabled={step === 1 || status.type === "loading"}
                >
                  Հետ
                </button>

                {step < 3 ? (
                  <button
                    type="button"
                    className="cc-btn cc-btnPrimary"
                    onClick={handleNext}
                    disabled={status.type === "loading"}
                  >
                    Հաջորդ
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="cc-btn cc-btnPrimary"
                    disabled={status.type === "loading"}
                  >
                    Ուղարկել պատվերը
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="cc-section cc-faq" id="faq">
        <div className="cc-container">
          <div className="cc-sectionHeader">
            <h2 className="cc-h2">FAQ</h2>
            <p className="cc-muted">Հաճախ տրվող հարցեր՝ արագ պատասխաններով</p>
          </div>

          <div className="cc-faqGrid">
            <details className="cc-faqItem">
              <summary>Քանի օր առաջ պետք է պատվիրեմ?</summary>
              <p>Լավ է 2–5 օր առաջ։ Բարդ դիզայնների համար՝ ավելի շուտ։</p>
            </details>

            <details className="cc-faqItem">
              <summary>Կարո՞ղ եմ նկար ուղարկել որպես օրինակ</summary>
              <p>Այո, կարող ես դնել link (Instagram/Pinterest) և գրել ցանկալի գույները։</p>
            </details>

            <details className="cc-faqItem">
              <summary>Կա՞ առաքում</summary>
              <p>Այո։ Կարող ես ընտրել առաքում կամ pickup (խանութից վերցնել)։</p>
            </details>

            <details className="cc-faqItem">
              <summary>Կարո՞ղ եք առանց ընկույզի/գլյուտենի տարբերակ անել</summary>
              <p>Նշիր ալերգիաները ձևում, և մենք կասենք հնարավոր տարբերակները։</p>
            </details>

            <details className="cc-faqItem">
              <summary>Ինչպե՞ս է պատվերը հաստատվում</summary>
              <p>Մենք կապ ենք հաստատում, ճշտում մանրամասները, հետո հաստատում պատվերը։</p>
            </details>
          </div>

          <div className="cc-contactStrip">
            <div>
              <h3 className="cc-stripTitle">Ուզու՞մ ես արագ կապ</h3>
              <p className="cc-muted">Գրիր կամ զանգիր՝ արագ հաստատման համար։</p>
            </div>
            <div className="cc-stripActions">
              <a className="cc-btn cc-btnPrimary" href="tel:+37400000000">
                Զանգել հիմա
              </a>
              <a className="cc-btn cc-btnGhost" href="#">
                Instagram
              </a>
              <a className="cc-btn cc-btnGhost" href="#">
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
