"use client";

import { useRef, useState } from "react";

const links = [
  ["Modules", "#modules"],
  ["How it works", "#how"],
  ["Services", "#services"],
  ["FAQ", "#faq"],
  ["Contact", "#contact"],
];

export function ResponsiveNavigation() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  function closeOnEscape(event: React.KeyboardEvent) {
    if (event.key === "Escape" && open) {
      setOpen(false);
      buttonRef.current?.focus();
    }
  }

  return (
    <div className="responsive-nav">
      <button
        ref={buttonRef}
        className="mobile-menu-toggle"
        type="button"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls="primary-navigation"
        onClick={() => setOpen((value) => !value)}
        onKeyDown={closeOnEscape}
      >
        {open ? (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        )}
      </button>
      <nav
        className="main-nav"
        id="primary-navigation"
        aria-label="Main navigation"
        data-open={open}
        onKeyDown={closeOnEscape}
      >
        {links.map(([label, href]) => (
          <a href={href} key={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
    </div>
  );
}
