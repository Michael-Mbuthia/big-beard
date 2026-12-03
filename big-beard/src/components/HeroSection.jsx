import React from "react";
import Button from "./Button.jsx";
import { whatsappLink } from "../links.js";

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow hero-eyebrow">Premium beard care</span>
          <h1>Make your beard<br /><em>your signature.</em></h1>
          <p>Thoughtful beard care essentials made to soften, nourish and help you manage your beard. Meet the Big Beard care range.</p>
          <div className="hero-actions">
            <Button href="#products">Explore products</Button>
            <Button href={whatsappLink("Hello Big Beard, I'd like to know more.")} variant="outline">Chat with us</Button>
          </div>
        </div>
        <div className="hero-art">
          <img src="/images/brand-logo-cutout.png" alt="Big Beard illustrated brand mark" />
        </div>
      </div>
    </section>
  );
}
