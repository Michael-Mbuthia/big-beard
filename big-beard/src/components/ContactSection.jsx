import React from "react";
import Button from "./Button.jsx";
import { whatsappLink } from "../links.js";

export default function ContactSection() {
  return (
    <section className="contact-cta" id="contact">
      <div className="container">
        <span className="eyebrow">Ready when you are</span>
        <h2>Let?s get your beard-care routine started.</h2>
        <p>Place an order or ask us about the Big Beard range directly on WhatsApp.</p>
        <Button href={whatsappLink("Hello Big Beard, I'd like to place an order.")}>Order via WhatsApp</Button>
      </div>
    </section>
  );
}
