import React from "react";
import Button from "./Button.jsx";
import { products } from "../products.js";
import { whatsappLink } from "../links.js";

function ProductCard({ product }) {
  return (
    <article className="product-card">
      {product.images ? (
        <div className="product-image product-image--gallery">
          {product.images.map((image) => (
            <img key={image.src} src={image.src} alt={image.alt} loading="lazy" />
          ))}
        </div>
      ) : (
        <div className="product-image">
          <img src={product.image} alt={product.imageAlt} loading="lazy" />
        </div>
      )}
      <div className="product-copy">
        <span className="eyebrow">{product.tag}</span>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-price">{product.price}{product.size && <span>{product.size}</span>}</div>
        <span className="delivery-note">Delivery included</span>
        <Button href={whatsappLink(product.message)}>{product.action}</Button>
      </div>
    </article>
  );
}

export default function ProductsSection() {
  return (
    <section className="section" id="products">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">The Big Beard collection</span>
          <h2>Care that starts with the essentials.</h2>
          <p>Explore the products in the Big Beard range. Message us on WhatsApp to place your order or ask about the conditioning butter.</p>
        </div>
        <div className="product-grid">
          {products.map((product) => <ProductCard key={product.name} product={product} />)}
        </div>
      </div>
    </section>
  );
}
