import React from "react";

export default function TestimonialsSection() {
  return (
    <section className="testimonials" id="testimonials" aria-label="Customer testimonials">
      <div className="container">
        <div className="testimonials-heading">
          <span className="eyebrow">Kind words from our customers</span>
          <h2>The Big Beard experience.</h2>
          <p>Real customer feedback shared with Big Beard.</p>
        </div>
      </div>
      <div className="testimonial-marquee" aria-label="Customer testimonials moving from right to left">
        <div className="testimonial-track">
          {[0, 1].map((copy) => (
            <div className="testimonial-group" aria-hidden={copy === 1 ? "true" : undefined} key={copy}>
              {Array.from({ length: 10 }, (_, index) => (
                <article className="testimonial-slide" key={index}>
                  <img src={`/images/testimonials/testimonial-${String(index + 1).padStart(2, "0")}.png`} alt={copy === 1 ? "" : `Big Beard customer feedback ${index + 1}`} loading="lazy" />
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="container testimonials-note">
        <span aria-label="Five stars">?????</span>
        <p>Thank you to everyone who has shared their Big Beard experience.</p>
      </div>
    </section>
  );
}
