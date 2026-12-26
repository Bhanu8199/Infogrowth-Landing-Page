"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";

const menus = [
  {
    label: "Platform",
    links: [
      ["HRMS modules", "#modules"],
      ["How it works", "#how"],
      ["Payroll", "#payroll"],
    ],
  },
  {
    label: "Solutions",
    links: [
      ["Our Services", "#services"],
    ],
  },
  {
    label: "Resources",
    links: [
      ["Frequently asked questions", "#faq"],
    ],
  },
] as const;

export function ResponsiveNavigation({
  loginUrl,
  registerUrl,
}: {
  loginUrl: string;
  registerUrl: string;
}) {
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const menuButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    function closeOnOutsideClick(event: PointerEvent) {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) {
        setOpenMenu(null);
      }
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, []);

  function closeOnEscape(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape" && (open || openMenu)) {
      if (openMenu) menuButtonRefs.current[openMenu]?.focus();
      else buttonRef.current?.focus();
      setOpen(false);
      setOpenMenu(null);
    }
  }

  function closeMenus() {
    setOpen(false);
    setOpenMenu(null);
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
        onClick={() => {
          setOpen((value) => !value);
          setOpenMenu(null);
        }}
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
        ref={navRef}
        className="main-nav"
        id="primary-navigation"
        aria-label="Main navigation"
        data-open={open}
        onKeyDown={closeOnEscape}
      >
        {menus.map(({ label, links }) => (
          <div className="nav-group" key={label}>
            <button
              ref={(element) => {
                menuButtonRefs.current[label] = element;
              }}
              className="nav-group-toggle"
              type="button"
              aria-expanded={openMenu === label}
              aria-controls={`nav-${label.toLowerCase()}`}
              onClick={() => setOpenMenu((current) => current === label ? null : label)}
            >
              {label}
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="m3.5 6 4.5 4 4.5-4" />
              </svg>
            </button>
            <div
              className="nav-dropdown"
              id={`nav-${label.toLowerCase()}`}
              data-open={openMenu === label}
            >
              {links.map(([linkLabel, href]) => (
                <a href={href} key={linkLabel} onClick={closeMenus}>
                  {linkLabel}
                </a>
              ))}
            </div>
          </div>
        ))}
        <a className="nav-contact" href="#contact" onClick={closeMenus}>Contact</a>
        <div className="mobile-nav-actions">
          <a className="mobile-nav-sign-in" href={loginUrl} onClick={closeMenus}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 4h6v16h-6M10 17l5-5-5-5m5 5H3" /></svg>
            Sign In
          </a>
          <a className="mobile-nav-sign-up" href={registerUrl} onClick={closeMenus}>
            Get Started <span aria-hidden="true">→</span>
          </a>
        </div>
      </nav>
    </div>
  );
}
