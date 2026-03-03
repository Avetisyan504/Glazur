import React from "react";

import ContactHero from "../contact/ContactHero";
import ContactCards from "../contact/ContactCards";
import ContactDeliveryPickup from "../contact/ContactDeliveryPickup";
import ContactForm from "../contact/ContactForm";
import ContactMap from "../contact/ContactMap";
import ContactSocial from "../contact/ContactSocial";
import Header from "../pages/Header";
import Footer from "../pages/Footer";

export default function Contact() {
  return (
    <main className="contactPage">
        <Header/>
        <ContactHero />
        <ContactCards />
        <ContactDeliveryPickup />
        <ContactForm />
        <ContactMap />
        <ContactSocial />
        <Footer/>
    </main>
  );
}
