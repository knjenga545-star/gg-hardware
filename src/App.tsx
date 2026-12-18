import { useEffect, useState, type FormEvent, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";

const CONTACT_EMAIL = "henryndrng@gmail.com";
const CONTACT_PHONE = "0720966419";
const CONTACT_PHONE_DISPLAY = `${CONTACT_PHONE.slice(0, 3)} ${CONTACT_PHONE.slice(3, 6)} ${CONTACT_PHONE.slice(6)}`;
const CONTACT_PHONE_E164 = `+254${CONTACT_PHONE.replace(/^0/, "")}`;
const WHATSAPP_PHONE = CONTACT_PHONE_E164.replace(/\D/g, "");

type IconName =
  | "arrow"
  | "arrowDown"
  | "arrowUpRight"
  | "bolt"
  | "building"
  | "chevron"
  | "globe"
  | "hammer"
  | "mail"
  | "megaphone"
  | "menu"
  | "paint"
  | "phone"
  | "plumbing"
  | "roof"
  | "search"
  | "server"
  | "shop"
  | "social"
  | "whatsapp"
  | "wrench"
  | "close";

function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  const glyphs: Record<IconName, ReactNode> = {
    arrow: <path d="M4.5 12h14m-6-6 6 6-6 6" />,
    arrowDown: <path d="M12 4v15m-6-6 6 6 6-6" />,
    arrowUpRight: <path d="M7 17 17 7M8 7h9v9" />,
    bolt: <path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z" />,
    building: (
      <>
        <path d="M4 20h16M6 20V8l6-4 6 4v12M9 10h.01M15 10h.01M9 14h.01M15 14h.01M11 20v-3h2v3" />
      </>
    ),
    chevron: <path d="m7 10 5 5 5-5" />,
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </>
    ),
    hammer: (
      <>
        <path d="m14 5 5 5M12 7l5-5 5 5-5 5M4 17l8-8 5 5-8 8-5-5Z" />
        <path d="m7 14 3 3" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    megaphone: (
      <>
        <path d="m4 14 3 1.5L19 20V4L7 8.5 4 10v4Z" />
        <path d="M7 15.5 9 20h3l-2-5.5M19 9l2-1M19 15l2 1" />
      </>
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    paint: <path d="M4 4h13v6H4zM7 10v3h10a3 3 0 0 1 3 3v1M12 13v8M9 21h6" />,
    phone: (
      <path d="M7 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-2l-4.5-2-2 2a14 14 0 0 1-5.5-5.5l2-2L9 3H7Z" />
    ),
    plumbing: <path d="M6 4v5a4 4 0 0 0 4 4h4a4 4 0 0 1 4 4v3M3 4h6M15 20h6M18 17v3" />,
    roof: <path d="m3 12 9-8 9 8M5 11v9h14v-9M9 20v-5h6v5" />,
    search: (
      <>
        <circle cx="10.8" cy="10.8" r="6.8" />
        <path d="m16 16 4.5 4.5" />
      </>
    ),
    server: (
      <>
        <rect x="4" y="4" width="16" height="7" rx="1.5" />
        <rect x="4" y="13" width="16" height="7" rx="1.5" />
        <path d="M8 7.5h.01M8 16.5h.01M12 7.5h5M12 16.5h5" />
      </>
    ),
    shop: (
      <>
        <path d="M4 10v10h16V10M3 4h18l-1.5 6H4.5L3 4ZM9 20v-6h6v6" />
        <path d="M8 10a2 2 0 0 0 4 0 2 2 0 0 0 4 0" />
      </>
    ),
    social: (
      <>
        <circle cx="7" cy="7" r="3" />
        <circle cx="17" cy="7" r="3" />
        <circle cx="12" cy="17" r="3" />
        <path d="m9.5 9 1.2 5M14.5 9l-1.2 5M10 7h4" />
      </>
    ),
    whatsapp: (
      <>
        <path d="M20 11.4a8.1 8.1 0 0 1-12.2 7L4 20l1.5-3.6A8.1 8.1 0 1 1 20 11.4Z" />
        <path d="M8.4 8.2c.2-.4.4-.5.7-.5h.5c.2 0 .4.1.5.4l.8 1.8c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4-.1.6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.7-.6c.2-.2.4-.2.7-.1l1.8.8c.3.1.4.3.4.5v.5c0 .3-.1.6-.5.7-.5.3-1.1.4-1.7.3-1.2-.2-2.7-1-4-2.3-1.3-1.3-2.1-2.8-2.3-4-.1-.6 0-1.2.3-1.7Z" />
      </>
    ),
    wrench: <path d="M14 6a5 5 0 0 0 6 6L11 21a2.1 2.1 0 0 1-3-3l9-9a5 5 0 0 1-6-6l3 3 3-1 1-3-3-3Z" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {glyphs[name]}
    </svg>
  );
}

function BrandLogo() {
  return (
    <svg className="brand__logo" viewBox="0 0 300 300" aria-hidden="true" fill="none">
      <path d="M23 103 150 25l127 78" stroke="#e6b019" strokeWidth="10" strokeLinejoin="round" />
      <path d="M220 46h24v46M132 64v-18h18v18M158 64v-18h18v18" stroke="#e6b019" strokeWidth="6" />
      <text x="36" y="163" fill="#e4e7eb" fontFamily="Arial, sans-serif" fontSize="100" fontWeight="900" letterSpacing="-8">G.</text>
      <text x="159" y="163" fill="#eab51f" fontFamily="Arial, sans-serif" fontSize="100" fontWeight="900" letterSpacing="-8">G</text>
      <path d="M24 176h252" stroke="#e6b019" strokeWidth="4" />
      <text x="150" y="216" fill="#eab51f" fontFamily="Arial, sans-serif" fontSize="30" fontWeight="800" letterSpacing="4" textAnchor="middle">HARDWARE</text>
      <text x="150" y="244" fill="#f2f0ec" fontFamily="Georgia, serif" fontSize="14" fontStyle="italic" textAnchor="middle">Your Reliable Building Partner</text>
      <path d="M45 274h68m74 0h68" stroke="#e6b019" strokeWidth="4" />
      <path d="M128 268c3-15 14-24 22-24s19 9 22 24l-5 7h-34l-5-7ZM124 277h52" stroke="#f2f0ec" strokeWidth="4" strokeLinejoin="round" />
    </svg>
  );
}

const services = [
  {
    number: "01",
    icon: "building" as const,
    title: "Building materials",
    summary: "Core supplies for foundations, walls and structural work.",
    detail:
      "Ask us about cement, aggregates, blocks, reinforcement and other essentials for your building project.",
  },
  {
    number: "02",
    icon: "plumbing" as const,
    title: "Plumbing & water",
    summary: "Pipes, fittings and essentials for water systems.",
    detail:
      "Find practical plumbing supplies and water-system fittings for repairs, renovations and new builds.",
  },
  {
    number: "03",
    icon: "bolt" as const,
    title: "Electrical supplies",
    summary: "Electrical fittings and essentials for your project.",
    detail:
      "Ask about the electrical items you need, from everyday fittings to supplies for larger building work.",
  },
  {
    number: "04",
    icon: "roof" as const,
    title: "Roofing & timber",
    summary: "Materials to help bring your roof and frame together.",
    detail:
      "Explore roofing and timber options for new builds, extensions and home improvements. Contact us to check availability.",
  },
  {
    number: "05",
    icon: "paint" as const,
    title: "Paints & finishes",
    summary: "The finishing touches for inside and outside your build.",
    detail:
      "Ask our team about paints and finishing supplies to help complete your renovation or new project.",
  },
  {
    number: "06",
    icon: "hammer" as const,
    title: "Tools & general hardware",
    summary: "Hand tools, fixings and everyday hardware essentials.",
    detail:
      "Get the hardware and tools you need for day-to-day maintenance, repairs and building work.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Tell us what you need",
    description:
      "Share what you are building or the supplies you are looking for.",
  },
  {
    number: "02",
    title: "Check your options",
    description:
      "Talk with our team about product options and availability.",
  },
  {
    number: "03",
    title: "Get building",
    description:
      "Confirm what you need and get your project moving.",
  },
];

function gmailComposeUrl(subject = "Hardware enquiry", body = "") {
  const query = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: CONTACT_EMAIL,
    su: subject,
    ...(body ? { body } : {}),
  });

  return `https://mail.google.com/mail/?${query.toString()}`;
}

function whatsappUrl(message = "Hello, I would like to ask about your services.") {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export default function App() {
  const [activeService, setActiveService] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const selectedService = services[activeService];

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  const handleServiceTabKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const tabKeys = ["ArrowLeft", "ArrowRight", "Home", "End"];
    if (!tabKeys.includes(event.key)) return;

    event.preventDefault();
    const currentTab = (event.target as HTMLElement).closest<HTMLElement>("[role='tab']");
    const currentIndex = currentTab ? Number(currentTab.dataset.index) : activeService;
    let nextIndex = currentIndex;

    if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = services.length - 1;
    else if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % services.length;
    } else {
      nextIndex = (currentIndex - 1 + services.length) % services.length;
    }

    setActiveService(nextIndex);
    document.getElementById(`service-tab-${nextIndex}`)?.focus();
  };

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const handleInquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const replyEmail = String(formData.get("email") ?? "").trim();
    const service = String(formData.get("service") ?? "").trim();
    const project = String(formData.get("project") ?? "").trim();
    const subject = `Hardware enquiry from ${name}`;
    const body = [
      `Hello, my name is ${name}.`,
      `My email address is ${replyEmail}.`,
      `I'm looking for: ${service}.`,
      "",
      project,
    ].join("\n");

    const gmailWindow = window.open(gmailComposeUrl(subject, body), "_blank");

    if (gmailWindow) {
      gmailWindow.opener = null;
      setFormStatus("Your message is ready in Gmail. Review it there, then press send.");
    } else {
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setFormStatus("Your email app is opening with your message ready to send.");
    }
  };

  return (
    <div className="site-shell">
      <main>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero__backdrop" aria-hidden="true">
            <img src="/images/gg-hardware-storefront.jpg" alt="" />
            <div className="hero__shade" />
          </div>

          <header className="site-header">
            <button
              className="menu-toggle"
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="primary-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <Icon name={menuOpen ? "close" : "menu"} />
            </button>

            <nav
              className={`site-nav${menuOpen ? " site-nav--open" : ""}`}
              id="primary-navigation"
              aria-label="Main navigation"
            >
              <a href="#services" onClick={() => setMenuOpen(false)}>Products</a>
              <a href="#approach" onClick={() => setMenuOpen(false)}>How to shop</a>
              <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            </nav>

            <a className="brand brand--header" href="#home" aria-label="G.G Hardware home">
              <span className="brand__logo-frame"><BrandLogo /></span>
            </a>
          </header>

          <div className="hero__content">
            <p className="eyebrow hero__eyebrow">
              <span className="eyebrow__line" />
              G.G Hardware / Building supplies
            </p>
            <h1 id="hero-title" className="hero__title">
              Your reliable<br />
              building<br />
              <span>partner.</span>
            </h1>
            <p className="hero__description">
              Find the essentials for building, repairs and home projects, with a team ready to help.
            </p>
            <div className="hero__actions">
              <a className="button button--bright" href={whatsappUrl("Hello, I would like to ask about your hardware supplies.")} target="_blank" rel="noreferrer">
                WhatsApp to enquire <Icon name="whatsapp" />
              </a>
              <a className="text-link hero__secondary" href="#services">
                Browse supplies <Icon name="arrowDown" />
              </a>
            </div>
          </div>

        </section>

        <section className="services-section" id="services" aria-labelledby="services-title">
          <div className="section-wrap">
            <div className="section-heading reveal">
              <div>
                <p className="eyebrow eyebrow--blue">Products &amp; supplies</p>
                <h2 id="services-title">Everything for your<br className="desktop-break" /> next build.</h2>
              </div>
              <p className="section-heading__intro">
                From core building materials to finishing details, browse our departments and ask us about availability.
              </p>
            </div>

            <div className="services-interface reveal">
              <div
                className="services-tabs"
                role="tablist"
                aria-label="Choose a product department"
                aria-orientation="horizontal"
                onKeyDown={handleServiceTabKeyDown}
              >
                {services.map((service, index) => {
                  const isSelected = activeService === index;

                  return (
                    <button
                      className={`service-tab${isSelected ? " service-tab--active" : ""}`}
                      id={`service-tab-${index}`}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls="service-panel"
                      tabIndex={isSelected ? 0 : -1}
                      data-index={index}
                      key={service.number}
                      onClick={() => setActiveService(index)}
                    >
                      <span className="service-tab__meta">
                        <span>{service.number}</span>
                        <Icon name={service.icon} />
                      </span>
                      <span className="service-tab__title">{service.title}</span>
                    </button>
                  );
                })}
              </div>

              <div
                className="service-panel"
                role="tabpanel"
                id="service-panel"
                aria-labelledby={`service-tab-${activeService}`}
                tabIndex={0}
                key={activeService}
              >
                <div className="service-panel__copy">
                  <p className="service-panel__eyebrow">Department / {selectedService.number}</p>
                  <h3>{selectedService.title}</h3>
                  <p className="service-panel__summary">{selectedService.summary}</p>
                  <p className="service-panel__detail">{selectedService.detail}</p>
                </div>
                <div className="service-panel__actions">
                  <span className="service-panel__icon"><Icon name={selectedService.icon} /></span>
                  <a className="service-panel__link" href={gmailComposeUrl(`Enquiry about ${selectedService.title}`)} target="_blank" rel="noreferrer">
                    Ask about this department <Icon name="arrowUpRight" />
                  </a>
                  <a
                    className="service-panel__link service-panel__link--whatsapp"
                    href={whatsappUrl(`Hello, I am interested in ${selectedService.title}. Could you share availability and pricing?`)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Icon name="whatsapp" /> WhatsApp to enquire <Icon name="arrowUpRight" />
                  </a>
                </div>
              </div>
            </div>

            <p className="services-note reveal">
              Call or WhatsApp us to check product availability and current pricing.
            </p>
          </div>
        </section>

        <section className="approach-section" id="approach" aria-labelledby="approach-title">
          <div className="section-wrap approach-wrap">
            <div className="approach-heading reveal">
              <p className="eyebrow"><span className="eyebrow__line" />How to shop</p>
              <h2 id="approach-title">From your list<br />to your build.</h2>
              <p>Tell us what you need and our team will help you find the right department.</p>
            </div>

            <div className="process-list">
              {processSteps.map((step, index) => (
                <article className="process-step reveal" key={step.number}>
                  <span className="process-step__number">{step.number}</span>
                  <span className="process-step__rule" aria-hidden="true" />
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  {index < processSteps.length - 1 && <span className="process-step__connector" aria-hidden="true" />}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="section-wrap contact-wrap">
            <div className="contact-copy reveal">
              <p className="eyebrow"><span className="eyebrow__line" />Get in touch</p>
              <h2 id="contact-title">Let's get your<br />project moving.</h2>
              <p className="contact-copy__text">
                Ask about the supplies you need, current availability or what to get for your next project.
              </p>

              <div className="contact-direct">
                <a className="contact-direct__item" href={`tel:${CONTACT_PHONE_E164}`}>
                  <span className="contact-direct__icon"><Icon name="phone" /></span>
                  <span>
                    <small>Call us</small>
                    <strong>{CONTACT_PHONE_DISPLAY}</strong>
                  </span>
                  <Icon name="arrowUpRight" className="contact-direct__arrow" />
                </a>
                <a
                  className="contact-direct__item"
                  href={whatsappUrl("Hello, I am interested in your hardware supplies. Please share availability and pricing.")}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="contact-direct__icon"><Icon name="whatsapp" /></span>
                  <span>
                    <small>WhatsApp</small>
                    <strong>{CONTACT_PHONE_DISPLAY}</strong>
                  </span>
                  <Icon name="arrowUpRight" className="contact-direct__arrow" />
                </a>
                <a className="contact-direct__item" href={`mailto:${CONTACT_EMAIL}`}>
                  <span className="contact-direct__icon"><Icon name="mail" /></span>
                  <span>
                    <small>Email us</small>
                    <strong>{CONTACT_EMAIL}</strong>
                  </span>
                  <Icon name="arrowUpRight" className="contact-direct__arrow" />
                </a>
              </div>

              <a className="gmail-link" href={gmailComposeUrl("Hardware enquiry")} target="_blank" rel="noreferrer">
                Email the store <Icon name="arrowUpRight" />
              </a>
            </div>

            <form className="inquiry-form reveal" onSubmit={handleInquiry}>
              <div className="form-heading">
                <span className="form-heading__number">HARDWARE ENQUIRY</span>
                <h3>Request a quote</h3>
              </div>
              <label className="form-field">
                <span>Your name</span>
                <input autoComplete="name" name="name" placeholder="Name" required />
              </label>
              <label className="form-field">
                <span>Email address</span>
                <input autoComplete="email" name="email" type="email" placeholder="you@example.com" required />
              </label>
              <label className="form-field">
                <span>What are you looking for?</span>
                <select name="service" defaultValue="" required>
                  <option value="" disabled>Select a department</option>
                  {services.map((service) => <option key={service.number} value={service.title}>{service.title}</option>)}
                  <option value="Something else">Something else</option>
                </select>
              </label>
              <label className="form-field">
                <span>Tell us what you need</span>
                <textarea name="project" placeholder="Products, quantities or project details..." rows={3} required />
              </label>
              <div className="form-submit-row">
                <button className="button button--bright" type="submit">
                  Send a request <Icon name="arrow" />
                </button>
                <span className="form-submit-note">Opens a pre-filled Gmail draft.</span>
              </div>
              <p className="form-status" role="status" aria-live="polite">{formStatus}</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-wrap site-footer__inner">
          <a className="brand brand--footer" href="#home" aria-label="G.G Hardware, back to top">
            <span className="brand__logo-frame"><BrandLogo /></span>
          </a>
          <p>Your reliable building partner.</p>
          <a className="footer-top" href="#home">Back to top <Icon name="arrowUpRight" /></a>
          <span className="site-footer__copyright">&copy; {new Date().getFullYear()} G.G Hardware</span>
        </div>
      </footer>
    </div>
  );
}