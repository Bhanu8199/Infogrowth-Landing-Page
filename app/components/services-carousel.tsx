"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

const services = [
  ["Onboarding", "Invite new hires, share invitation links and track who has submitted their details.", "onboarding"],
  ["People directory", "Search, filter and edit employee records, or import them from CSV and Excel.", "people"],
  ["Teams", "Group people into teams and keep reporting lines clear.", "teams"],
  ["Attendance", "A daily log of who is present, on leave, absent or flagged, with corrections.", "attendance"],
  ["Timesheets", "Monthly login and logout times with worked hours for each employee.", "time"],
  ["Leave and holidays", "Leave policies, balances, requests and a shared company holiday calendar.", "leave"],
  ["Payroll", "Monthly runs, salaries, tax and compliance, payslips and bank payment files.", "payroll"],
  ["Letters", "Prepare and print HR letters, such as employment verification, from employee records.", "letters"],
  ["E-Exit", "Follow employees serving notice, scheduled departures and completed exits.", "exit"],
  ["Reports", "Monthly attendance and leave reports by department or employee.", "reports"],
  ["Company profile", "Locations, announcements, custom fields, departments and designations.", "company"],
  ["Roles and audit log", "Custom roles with per-module access and a full history of changes.", "audit"],
] as const;

function ServiceIcon({ type }: { type: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {type === "attendance" || type === "time" ? (
        <>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 7v5l3 2" />
        </>
      ) : type === "payroll" ? (
        <>
          <rect x="3" y="6" width="18" height="12" rx="2" />
          <circle cx="12" cy="12" r="2" />
          <path d="M6 9h.01M18 15h.01" />
        </>
      ) : type === "leave" ? (
        <>
          <rect x="4" y="5" width="16" height="15" rx="2" />
          <path d="M8 3v4M16 3v4M4 10h16" />
        </>
      ) : type === "reports" ? (
        <path d="M5 20V10M12 20V4M19 20v-7" />
      ) : (
        <>
          <circle cx="12" cy="8" r="3" />
          <path d="M5 20v-1a7 7 0 0 1 14 0v1" />
        </>
      )}
    </svg>
  );
}

export function ServicesCarousel() {
  const [cardsPerPage, setCardsPerPage] = useState(4);
  const [position, setPosition] = useState(1);
  const [paused, setPaused] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [timerReset, setTimerReset] = useState(0);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const [announcement, setAnnouncement] = useState("");
  const touchStart = useRef<number | null>(null);
  const transitionFrame = useRef<number | null>(null);

  const pageCount = Math.ceil(services.length / cardsPerPage);
  const trackPosition = position > pageCount + 1 ? 1 : position;
  const active = trackPosition === 0 ? pageCount - 1 : trackPosition === pageCount + 1 ? 0 : trackPosition - 1;

  const restartTimer = useCallback(() => setTimerReset((value) => value + 1), []);
  const next = useCallback(() => {
    setPosition((value) => {
      const current = value > pageCount + 1 ? 1 : value;
      if (reducedMotion) {
        return current === pageCount + 1 || current === 0 || current >= pageCount ? 1 : current + 1;
      }
      return current >= pageCount ? pageCount + 1 : current + 1;
    });
    restartTimer();
  }, [pageCount, reducedMotion, restartTimer]);
  const previous = useCallback(() => {
    setPosition((value) => {
      const current = value > pageCount + 1 ? 1 : value;
      if (reducedMotion) {
        return current <= 1 || current === pageCount + 1 ? pageCount : current - 1;
      }
      return current <= 1 ? 0 : current - 1;
    });
    restartTimer();
  }, [pageCount, reducedMotion, restartTimer]);
  const goTo = useCallback((slide: number) => {
    setPosition(slide + 1);
    restartTimer();
  }, [restartTimer]);

  useEffect(() => {
    const updateCardsPerPage = () => {
      const count = window.matchMedia("(max-width: 767px)").matches
        ? 1
        : window.matchMedia("(max-width: 1023px)").matches
          ? 2
          : 4;
      setCardsPerPage(count);
    };
    updateCardsPerPage();
    window.addEventListener("resize", updateCardsPerPage);
    return () => window.removeEventListener("resize", updateCardsPerPage);
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const updateVisibility = () => setPageVisible(document.visibilityState === "visible");
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () => document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  useEffect(() => {
    if (paused || keyboardFocus || !pageVisible) return;
    const timer = window.setTimeout(next, 12000);
    return () => window.clearTimeout(timer);
  }, [keyboardFocus, next, pageCount, pageVisible, paused, position, timerReset]);

  useEffect(() => {
    return () => {
      if (transitionFrame.current !== null) {
        window.cancelAnimationFrame(transitionFrame.current);
      }
    };
  }, []);

  const slides = Array.from({ length: pageCount }, (_, index) =>
    services.slice(index * cardsPerPage, (index + 1) * cardsPerPage),
  );
  const extendedSlides = [slides[slides.length - 1], ...slides, slides[0]];

  function handleTransitionEnd(event: React.TransitionEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;
    if (trackPosition === 0 || trackPosition === pageCount + 1) {
      setTransitionEnabled(false);
      setPosition(trackPosition === 0 ? pageCount : 1);
      transitionFrame.current = window.requestAnimationFrame(() => {
        setTransitionEnabled(true);
        transitionFrame.current = null;
      });
    }
  }

  return (
    <div
      className="services-carousel"
      role="region"
      aria-label="HRMS services"
      aria-describedby="services-carousel-instructions"
      aria-keyshortcuts="Space"
      tabIndex={0}
      onFocusCapture={(event) => {
        if (event.target.matches(":focus-visible")) setKeyboardFocus(true);
      }}
      onBlurCapture={(event) => {
        if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) {
          setKeyboardFocus(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          previous();
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          next();
        }
        if (event.key === " " && event.target === event.currentTarget) {
          event.preventDefault();
          const nextPaused = !paused;
          setPaused(nextPaused);
          setAnnouncement(
            nextPaused
              ? "Automatic carousel stopped."
              : "Automatic carousel will resume when you leave this region.",
          );
        }
      }}
      onTouchStart={(event) => {
        touchStart.current = event.touches[0].clientX;
      }}
      onTouchEnd={(event) => {
        if (touchStart.current === null) return;
        const distance = event.changedTouches[0].clientX - touchStart.current;
        if (Math.abs(distance) > 45) {
          if (distance > 0) previous();
          else next();
        }
        touchStart.current = null;
      }}
    >
      <p className="sr-only" id="services-carousel-instructions">
        Automatically advances every 12 seconds. Keyboard focus pauses it. Press Space while this region is focused to stop or resume automatic movement.
      </p>
      <div className="carousel-viewport">
        <div
          className={`carousel-track${transitionEnabled && !reducedMotion && position === trackPosition ? "" : " no-transition"}`}
          style={{ transform: `translateX(-${trackPosition * 100}%)` }}
          onTransitionEnd={handleTransitionEnd}
        >
          {extendedSlides.map((slide, index) => {
            const isClone = index === 0 || index === extendedSlides.length - 1;
            const logicalIndex = index === 0 ? pageCount - 1 : index === extendedSlides.length - 1 ? 0 : index - 1;
            return (
              <div
                className="carousel-page"
                key={`${logicalIndex}-${isClone ? "clone" : "slide"}`}
                style={{ "--cards-per-page": cardsPerPage } as CSSProperties}
                role="group"
                aria-hidden={isClone || logicalIndex !== active}
                aria-label={`Slide ${logicalIndex + 1} of ${pageCount}`}
              >
                {slide.map(([title, description, type]) => (
                  <article className="service-card" key={title}>
                    <div className="service-icon">
                      <ServiceIcon type={type} />
                    </div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      <div className="carousel-footer">
        <div className="carousel-arrows">
          <button type="button" onClick={previous} aria-label="Previous services">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
          </button>
          <button type="button" onClick={next} aria-label="Next services">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
          </button>
        </div>

        <div className="carousel-dots" role="group" aria-label="Service slides">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              aria-current={active === index ? "step" : undefined}
              className={active === index ? "active" : ""}
              onClick={() => goTo(index)}
            />
          ))}
        </div>
        <span className="carousel-status sr-only" aria-live="polite">{announcement}</span>
      </div>
    </div>
  );
}
