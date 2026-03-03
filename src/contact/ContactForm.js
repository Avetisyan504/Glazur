import React, { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    topic: "Պատվեր",
    message: "",
  });

  function onChange(e) {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  }

  function onSubmit(e) {
    e.preventDefault();

    // MVP: placeholder submit action (replace with API / Supabase / Email service)
    // eslint-disable-next-line no-alert
    alert("Շնորհակալություն։ Ձեր հաղորդագրությունը ուղարկվեց (demo)։");
    setForm({ fullName: "", phone: "", topic: "Պատվեր", message: "" });
  }

  return (
    <section className="contactSection" aria-label="Contact form">
      <div className="container">
        <div className="formWrap" id="contact-form">
          <div className="sectionHeader">
            <h2 className="sectionTitle">Գրել հաղորդագրություն</h2>
            <p className="sectionSubtitle">
              Մենք սովորաբար պատասխանում ենք նույն օրը՝ աշխատանքային ժամերին։
            </p>
          </div>

          <form className="contactForm" onSubmit={onSubmit}>
            <div className="formGrid">
              <div className="field">
                <label className="label" htmlFor="fullName">Անուն Ազգանուն</label>
                <input
                  id="fullName"
                  className="input"
                  name="fullName"
                  value={form.fullName}
                  onChange={onChange}
                  placeholder="Օր․ Մարինե Կ."
                  required
                />
              </div>

              <div className="field">
                <label className="label" htmlFor="phone">Հեռախոսահամար</label>
                <input
                  id="phone"
                  className="input"
                  name="phone"
                  value={form.phone}
                  onChange={onChange}
                  placeholder="+374 XX XX XX XX"
                  inputMode="tel"
                  required
                />
              </div>

              <div className="field">
                <label className="label" htmlFor="topic">Թեմա</label>
                <select
                  id="topic"
                  className="input"
                  name="topic"
                  value={form.topic}
                  onChange={onChange}
                >
                  <option value="Պատվեր">Պատվեր</option>
                  <option value="Անհատական տորթ">Անհատական տորթ</option>
                  <option value="Առաքում">Առաքում</option>
                  <option value="Այլ">Այլ</option>
                </select>
              </div>

              <div className="field fieldFull">
                <label className="label" htmlFor="message">Հաղորդագրություն</label>
                <textarea
                  id="message"
                  className="input textarea"
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  placeholder="Գրի՛ր մանրամասները…"
                  required
                />
              </div>
            </div>

            <div className="formFooter">
              <button className="btnPrimary" type="submit">Ուղարկել</button>
              <p className="formNote">
                * Սա demo է․ եթե ուզում ես իրական ուղարկում (email/CRM/Supabase), ասա՝ ինչ backend ունես։
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
