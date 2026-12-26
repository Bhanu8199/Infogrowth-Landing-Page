import Image from "next/image";
import { ResponsiveNavigation } from "./components/responsive-navigation";
import { ServicesCarousel } from "./components/services-carousel";
import { ThemeToggle } from "./components/theme-toggle";

const REGISTER_URL = "https://hrms-jet-eight.vercel.app/register";
const LOGIN_URL = "https://hrms-jet-eight.vercel.app/login";

const steps = [
  ["01", "Get started", "Sign up to create your account and launch your company workspace, or join an existing organization through an HR invitation.", "user"],
  ["02", "Set up your organization", "Configure departments, shifts, leave policies, holidays and attendance rules.", "office"],
  ["03", "Onboard your people", "Invite new hires, track submissions and import employee records in bulk.", "people"],
  ["04", "Manage daily operations", "Track attendance, approve requests, process payroll and publish payslips.", "chart"],
] as const;

const services = [
  ["Staffing Services", "Find skilled professionals for your teams, from single hires to larger programs."],
  ["Digital Marketing", "Grow reach and demand with campaigns built around your business goals."],
  ["BPO Services", "Hand off repeatable back-office processes to a dedicated team."],
  ["SAP Services", "Implementation and support for the SAP landscape your business depends on."],
  ["FinTech: Order to Cash", "Streamline the path from customer order to cash collected."],
  ["Cloud Services", "Plan, migrate and run workloads on the major cloud platforms."],
  ["Managed IT Services", "Keep systems monitored, secure and running with a team behind them."],
];

export default function Home() {
  return (
    <>
      <header className="site-header" id="top">
        <a className="brand" href="#top" aria-label="InfoGrowth People home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3" /><path d="M3.5 19v-1a5.5 5.5 0 0 1 11 0v1M16 6a3 3 0 0 1 0 5M17.5 14a4.5 4.5 0 0 1 3 4.2V19" /></svg>
          </span>
          <span className="brand-copy">
            <span className="brand-name">InfoGrowth <b>People</b></span>
            <span className="brand-tagline">Human Resource Management</span>
          </span>
        </a>
        <ResponsiveNavigation loginUrl={LOGIN_URL} registerUrl={REGISTER_URL} />
        <div className="header-actions">
          <ThemeToggle />
          <a className="sign-in header-auth" href={LOGIN_URL}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 4h6v16h-6M10 17l5-5-5-5m5 5H3" /></svg>
            Sign In
          </a>
          <a className="sign-up header-auth" href={REGISTER_URL}>
            Get Started <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </a>
        </div>
      </header>

      <main>
        <section className="hero shell">
          <div className="hero-copy">
            <h1>Your workplace, <span>in one place.</span></h1>
            <p className="hero-lead">Manage your people, shifts, and leave with InfoGrowth People. Onboard new hires, track attendance, approve requests and run payroll without switching tools.</p>
            <div className="hero-actions">
              <a className="button-primary" href={REGISTER_URL}>Get Started <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
              <a className="button-secondary" href="#contact">Talk to us</a>
            </div>
          </div>
          <div className="hero-visual">
            <Image
              src="/hrms-dashboard.svg"
              alt="InfoGrowth People HRMS dashboard showing employee analytics, attendance and payroll"
              width={760}
              height={620}
              priority
            />
          </div>
        </section>

        <section className="modules-section" id="modules">
          <div className="shell">
            <p className="section-kicker">What we manage</p>
            <h2>Everything HR runs on, in one workspace</h2>
            <p className="section-lead">From the first day of a new hire to month-end payroll, each module shares the same employee records.</p>
            <ServicesCarousel />
          </div>
        </section>

        <section className="how-section shell" id="how">
          <p className="section-kicker">How it works</p>
          <h2>Up and running in four simple steps</h2>
          <div className="steps-grid" role="list" aria-label="Four steps to get started" tabIndex={0}>
            {steps.map(([number, title, text, icon]) => (
              <article className="step" key={number} role="listitem">
                <div className="step-meta">
                  <span className="step-number">{number}</span>
                  <span className="step-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      {icon === "user" ? (
                        <>
                          <circle cx="9" cy="8" r="3" />
                          <path d="M3.5 20v-1a5.5 5.5 0 0 1 11 0v1M18 7v6m-3-3h6" />
                        </>
                      ) : icon === "office" ? (
                        <>
                          <path d="M4 21h16M6 21V4h8v17M14 9h4v12" />
                          <path d="M9 8h2m-2 4h2m-2 4h2m6-4h.01m-.01 4h.01" />
                        </>
                      ) : icon === "people" ? (
                        <>
                          <circle cx="9" cy="8" r="3" />
                          <path d="M3.5 20v-1a5.5 5.5 0 0 1 11 0v1M16 5.5a3 3 0 0 1 0 5.8M17 14a4.5 4.5 0 0 1 3.5 4.4v.6" />
                        </>
                      ) : (
                        <path d="M4 20V14m5 6V9m5 11V12m5 8V5M2 20h20" />
                      )}
                    </svg>
                  </span>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="payroll-section shell" id="payroll">
          <div className="payroll-card">
            <div className="payroll-head"><strong>Payroll · December 2026</strong><span>Open month</span></div>
            <div className="metric-grid">
              <div><span>Draft</span><strong>1</strong></div>
              <div><span>Needs review</span><strong>0</strong></div>
              <div className="ready"><span>Ready</span><strong>0</strong></div>
            </div>
            <p className="payroll-note">Approval and finalization are available after month end.</p>
            <div className="payroll-tags"><span>Payroll register</span><span>Bank payment file</span><span>Payslips ZIP</span></div>
          </div>
          <div className="payroll-copy">
            <p className="section-kicker">Time and pay</p>
            <h2>From attendance to payslip, without spreadsheets</h2>
            <ul>
              <li><b>✓</b>Daily attendance with shifts, half days and weekly days off</li>
              <li><b>✓</b>Leave and attendance-correction requests with approvals</li>
              <li><b>✓</b>Monthly payroll drafts, adjustments, tax and declarations</li>
              <li><b>✓</b>Employees download their own payslips and attendance</li>
            </ul>
          </div>
        </section>

        <section className="security-section">
          <div className="shell security-grid">
            <div>
              <p className="section-kicker light">Control and trust</p>
              <h2>The right access for every person</h2>
              <div className="security-items">
                <article><h3>Roles and permissions</h3><p>Start with HR Admin and Employee, then build custom roles with per-module access.</p></article>
                <article><h3>Immutable audit log</h3><p>Every setup change, employee update and attendance correction is recorded.</p></article>
                <article><h3>Google sign-in</h3><p>Use Gmail or Google Workspace accounts with invitation-based employee access.</p></article>
              </div>
            </div>
            <div className="activity-card">
              <strong>Activity history</strong>
              <div className="activity-row"><span>employee</span><b className="orange">update</b><small>HR Admin · 5:50 pm</small></div>
              <div className="activity-row"><span>organization</span><b>insert</b><small>System · 5:34 pm</small></div>
              <div className="activity-row"><span>leave balance</span><b className="orange">update</b><small>HR Admin · 5:20 pm</small></div>
            </div>
          </div>
        </section>

        <section className="provided-services shell" id="services">
          <p className="section-kicker">Services we provide</p>
          <h2>More than software: technology and staffing services</h2>
          <p className="section-lead">Bring us in for the work around your HR system too.</p>
          <div className="provided-grid">
            {services.map(([title, text]) => (
              <article key={title}><h3>{title}</h3><p>{text}</p><a href="#contact">Consult us →</a></article>
            ))}
          </div>
        </section>

        <section className="stats-section">
          <div className="shell">
            <h2>InfoGrowth in numbers</h2>
            <div className="stats-grid">
              <div><strong>6+</strong><span>Years of experience</span></div>
              <div><strong>250+</strong><span>Skilled professionals</span></div>
              <div><strong>5+</strong><span>Global regions</span></div>
              <div><strong>110+</strong><span>Successful projects</span></div>
            </div>
          </div>
        </section>

        <section className="faq-section shell" id="faq">
          <h2>Questions, answered</h2>
          <details><summary>How do I sign in?</summary><p>With a Gmail or Google Workspace account. There is no separate password.</p></details>
          <details><summary>How do employees join my company?</summary><p>HR adds the employee and shares an invitation link. The employee signs in with Google and completes their profile.</p></details>
          <details><summary>Can I import my existing employees?</summary><p>Yes. Import people from CSV or Excel, or add them one by one.</p></details>
          <details><summary>When can I finalize payroll?</summary><p>You can generate drafts during the month. Finalization and payslip files are available after month end.</p></details>
        </section>

        <section className="contact-section shell" id="contact">
          <div><p className="section-kicker">Consult us</p><h2>Get answers to your questions</h2><p className="section-lead">Tell us what you need and we will respond within 24 hours.</p></div>
          <form>
            <div className="form-row"><label>Name<input type="text" name="name" /></label><label>Email<input type="email" name="email" /></label></div>
            <label>Inquiry type<select name="inquiry"><option>HR platform demo</option><option>Staffing services</option><option>Digital marketing</option><option>BPO, SAP, Cloud or Managed IT</option></select></label>
            <label>Message<textarea name="message" rows={4} /></label>
            <button type="button" className="button-primary">Send message</button>
          </form>
        </section>

        <section className="bottom-cta shell">
          <div>
            <h2>Bring your people, shifts and leave into one place</h2>
            <p>Create your company in minutes, or join one with an invitation.</p>
            <div><a className="cta-primary" href={REGISTER_URL}>Launch Your Workspace</a><a className="cta-secondary" href={LOGIN_URL}>Sign In</a></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-grid">
          <div className="footer-brand"><div className="brand"><span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3" /><path d="M3.5 19v-1a5.5 5.5 0 0 1 11 0v1M16 6a3 3 0 0 1 0 5" /></svg></span><span>InfoGrowth <b>People</b></span></div><p>Employee onboarding, attendance, leave and payroll in one workspace.</p></div>
          <div><strong>Company</strong><a href="#modules">Modules</a><a href="#how">How it works</a><a href="#faq">FAQ</a></div>
          <div><strong>Services</strong><a href="#services">Staffing</a><a href="#services">Digital Marketing</a><a href="#services">Cloud and Managed IT</a></div>
          <div><strong>Support</strong><a href="#contact">Contact us</a><a href="#top">Terms</a><a href="#top">Privacy</a></div>
        </div>
        <div className="shell footer-bottom"><span>© 2026 InfoGrowth. All rights reserved.</span><div className="socials">
          <a href="https://www.linkedin.com/company/infogrowth-pvt-ltd/" target="_blank" rel="noopener noreferrer" aria-label="InfoGrowth on LinkedIn" title="LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 8.5H3.5V21h3ZM5 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM21 13.5c0-3.8-2-5.5-4.7-5.5a4.1 4.1 0 0 0-3.7 2V8.5H9.5V21h3.1v-6.2c0-1.6.3-3.2 2.3-3.2 2 0 2 1.8 2 3.3V21H21Z" /></svg></a>
          <a href="https://www.instagram.com/infogrowth/" target="_blank" rel="noopener noreferrer" aria-label="InfoGrowth on Instagram" title="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.4" cy="6.6" r="1" /></svg></a>
        </div></div>
      </footer>
    </>
  );
}
