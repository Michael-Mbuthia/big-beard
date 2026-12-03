import React from "react";
import Button from "./Button.jsx";
import { whatsappLink } from "../links.js";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <a className="brand" href="#home" aria-label="Big Beard home">
          <img src="/images/brand-logo-cutout.png" alt="Big Beard" />
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#products">Products</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#approach">Our approach</a>
          <a href="#contact">Contact</a>
        </nav>
        <Button href={whatsappLink("Hello Big Beard, I'd like to place an order.")}>Order on WhatsApp</Button>
      </div>
    </header>
  );
}
