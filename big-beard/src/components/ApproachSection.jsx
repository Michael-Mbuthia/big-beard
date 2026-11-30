import React from "react";

const features = [
  { number: "01", title: "Soften", text: "Make beard care part of your everyday grooming routine." },
  { number: "02", title: "Nourish", text: "Explore blends with familiar oils and conditioning ingredients." },
  { number: "03", title: "Manage", text: "Choose the essentials that help you care for your beard your way." },
];

export default function ApproachSection() {
  return (
    <section className="section approach" id="approach">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">The Big Beard approach</span>
          <h2>Keep your routine simple.</h2>
          <p>Good beard care is about giving your beard regular attention with products designed for the job.</p>
        </div>
        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature" key={feature.number}>
              <span className="feature-number">{feature.number}</span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
