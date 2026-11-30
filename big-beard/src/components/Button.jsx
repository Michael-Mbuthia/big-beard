import React from "react";

export default function Button({ href, children, variant = "primary" }) {
  const opensNewTab = /^https?:\/\//.test(href);

  return (
    <a
      className={`button button--${variant}`}
      href={href}
      target={opensNewTab ? "_blank" : undefined}
      rel={opensNewTab ? "noreferrer" : undefined}
    >
      {children}
    </a>
  );
}
