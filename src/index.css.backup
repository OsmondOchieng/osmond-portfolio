import { useState } from "react";
import "./index.css";

type SectionId =
  | "home"
  | "about"
  | "services"
  | "experience"
  | "projects"
  | "contact";

const navItems: { label: string; id: SectionId }[] = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Services", id: "services" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

/* =========================================================
   O + A UNIFIED GEOMETRIC EMBLEM
   The O creates the outer structure.
   The A is constructed into the same geometry.
   ========================================================= */

function OALogo({
  size = 52,
  light = false,
}: {
  size?: number;
  light?: boolean;
}) {
  return (
    <div
      className={`oa-logo ${light ? "oa-logo-light" : ""}`}
      style={{ width: size, height: size }}
      aria-label="Osmond Ajwang' Odera logo"
    >
      <svg
        viewBox="0 0 100 100"
        role="img"
        aria-labelledby="oaLogoTitle"
      >
        <title id="oaLogoTitle">OA geometric monogram</title>

        {/* Outer O structure */}
        <path
          className="oa-logo-outer"
          d="
            M50 7
            C26.25 7 7 26.25 7 50
            C7 73.75 26.25 93 50 93
            C73.75 93 93 73.75 93 50
            C93 26.25 73.75 7 50 7
            Z
          "
        />

        {/* Inner O cut-out */}
        <path
          className="oa-logo-inner"
          d="
            M50 22
            C34.54 22 22 34.54 22 50
            C22 65.46 34.54 78 50 78
            C65.46 78 78 65.46 78 50
            C78 34.54 65.46 22 50 22
            Z
          "
        />

        {/* A left architectural stroke */}
        <path
          className="oa-logo-a"
          d="
            M28 74
            L46.5 27
            L53.5 27
            L72 74
          "
        />

        {/* A center bar */}
        <path
          className="oa-logo-a-bar"
          d="
            M36.5 57
            L63.5 57
          "
        />

        {/* A center connection */}
        <path
          className="oa-logo-a-core"
          d="
            M50 27
            L50 57
          "
        />
      </svg>
    </div>
  );
}

/* =========================================================
   SMALL ICONS
   ========================================================= */

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h13" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.1 11.6a8.1 8.1 0 0 1-11.9 7.1L4 20l1.3-4a8.1 8.1 0 1 1 14.8-4.4Z" />
      <path d="M8.6 8.4c.2-.4.4-.5.7-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.6.7c-.1.1-.1.3 0 .5.4.7 1 1.3 1.7 1.7.2.1.4.1.5 0l.7-.6c.2-.2.4-.2.6-.1l1.7.7c.3.1.4.3.4.5v.5c0 .3-.1.5-.5.7-.5.2-1.1.2-1.7 0-1-.4-2.1-1-3-1.9-.9-.9-1.5-2-1.9-3-.2-.6-.2-1.2 0-1.7Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 3h3l1.5 4-2 1.5a15 15 0 0 0 6 6l1.5-2 4 1.5v3c0 1.1-.9 2-2 2C10.2 19 5 13.8 5 5c0-1.1.9-2 2-2Z" />
    </svg>
  );
}

/* =========================================================
   SERVICES
   ========================================================= */

const services = [
  {
    number: "01",
    title: "Information Systems",
    description:
      "Support, maintain and improve digital systems that help organizations operate efficiently.",
    tags: ["Systems", "ERP", "Support"],
  },
  {
    number: "02",
    title: "Data Analytics & BI",
    description:
      "Turn organizational data into useful insights, KPI dashboards and decision-support information.",
    tags: ["SQL", "Python", "Dashboards"],
  },
  {
    number: "03",
    title: "Full-Stack Web Development",
    description:
      "Build modern responsive websites and web applications with practical user-focused interfaces.",
    tags: ["React", "JavaScript", "Web"],
  },
  {
    number: "04",
    title: "Laptop Repair & Maintenance",
    description:
      "Troubleshoot hardware and software problems, system issues, installations and general laptop maintenance.",
    tags: ["Hardware", "Software", "Maintenance"],
  },
  {
    number: "05",
    title: "Phone Repair & Support",
    description:
      "Provide practical phone troubleshooting, software support and device assistance.",
    tags: ["Devices", "Troubleshooting", "Support"],
  },
  {
    number: "06",
    title: "Remote IT Support",
    description:
      "Assist users remotely with technical problems, software configuration and everyday ICT challenges.",
    tags: ["Remote", "ICT", "Technical"],
  },
  {
    number: "07",
    title: "CV & Resume Optimization",
    description:
      "Improve CV structure, clarity and presentation to communicate professional experience effectively.",
    tags: ["CV", "Career", "Editing"],
  },
  {
    number: "08",
    title: "Professional Documents",
    description:
      "Prepare and organize proposals, reports, documents and other professional materials.",
    tags: ["Reports", "Proposals", "Documents"],
  },
  {
    number: "09",
    title: "Presentations & Design",
    description:
      "Create clear presentations, posters and visual communication materials with a professional look.",
    tags: ["PowerPoint", "Design", "Visuals"],
  },
];

/* =========================================================
   EXPERIENCE
   ========================================================= */

const experiences = [
  {
    period: "JUL 2026 — PRESENT",
    company: "CPF GROUP",
    role: "Data Analytics & Business Intelligence Intern",
    description:
      "Working on data analytics, management dashboards, data integration and business intelligence initiatives.",
    technologies: ["React.js", "SQL", "Python", "JavaScript"],
  },
  {
    period: "MAR 2026 — APR 2026",
    company: "KISE",
    role: "External ICT Facilitator",
    description:
      "Provided ICT-related facilitation and technical support within an institutional environment.",
    technologies: ["ICT Support", "Training", "Technical Support"],
  },
  {
    period: "MAR 2025 — MAR 2026",
    company: "KISE / PUBLIC SERVICE COMMISSION",
    role: "ICT Intern",
    description:
      "Provided first-level ICT support, hardware and software troubleshooting, network support and institutional systems assistance.",
    technologies: ["IT Support", "LAN", "ERP", "Systems"],
  },
  {
    period: "SEP 2023 — DEC 2023",
    company: "MMUST",
    role: "ICT Attachment",
    description:
      "Gained practical experience in institutional ICT operations, technical support and computing environments.",
    technologies: ["ICT", "Support", "Systems"],
  },
];

/* =========================================================
   PROJECTS
   ========================================================= */

const projects = [
  {
    number: "01",
    category: "E-COMMERCE / REACT",
    title: "WAAJ Marketplace",
    description:
      "A modern marketplace experience built with React, focused on product discovery, shopping flow and responsive user experience.",
    stack: ["React", "JavaScript", "CSS"],
  },
  {
    number: "02",
    category: "PERSONAL BRAND / REACT",
    title: "Osmond Portfolio",
    description:
      "A personal technology brand and portfolio bringing together ICT, data analytics, web development and technical services.",
    stack: ["React", "TypeScript", "CSS"],
  },
  {
    number: "03",
    category: "DATA / BI",
    title: "Management Dashboards",
    description:
      "Interactive dashboard concepts designed to transform organizational data into clear KPI-driven views.",
    stack: ["React", "SQL", "Python"],
  },
  {
    number: "04",
    category: "PRODUCTIVITY / WEB",
    title: "Proposal Generator",
    description:
      "A practical concept for creating structured professional proposals and documents through a web-based workflow.",
    stack: ["Web", "JavaScript", "UI"],
  },
];

/* =========================================================
   APP
   ========================================================= */

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: SectionId) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setMobileMenuOpen(false);
  };

  return (
    <div className="site-shell">
      {/* =====================================================
          NAVIGATION
          ===================================================== */}

      <header className="navbar">
        <div className="nav-container">
          <button
            className="brand"
            onClick={() => scrollToSection("home")}
            aria-label="Go to home"
          >
            <OALogo size={48} />

            <span className="brand-text">
              <strong>OSMOND</strong>
              <small>AJWANG' ODERA</small>
            </span>
          </button>

          <nav className="desktop-nav">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <a
            className="nav-whatsapp"
            href="https://wa.me/254784975138?text=Hello%20Osmond%2C%20I%20would%20like%20to%20discuss%20a%20project."
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon />
            <span>Let's Talk</span>
          </a>

          <button
            className="mobile-menu-button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="mobile-nav">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
              >
                {item.label}
              </button>
            ))}

            <a
              href="https://wa.me/254784975138?text=Hello%20Osmond%2C%20I%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon />
              WhatsApp
            </a>
          </div>
        )}
      </header>

      <main>
        {/* ===================================================
            HERO
            =================================================== */}

        <section id="home" className="hero-section">
          <div className="hero-background-grid" />

          <div className="hero-container">
            <div className="hero-copy">
              <div className="eyebrow">
                <span className="eyebrow-line" />
                TECHNOLOGY • DATA • SYSTEMS
              </div>

              <h1>
                Building with
                <span> Technology.</span>
                <br />
                Solving with
                <span> Data.</span>
                <br />
                Creating for
                <span> People.</span>
              </h1>

              <p className="hero-description">
                I'm <strong>Osmond Ajwang' Odera</strong>, an ICT professional
                focused on information systems, data analytics, web
                development and practical technology solutions.
              </p>

              <div className="hero-roles">
                <span>Information Systems</span>
                <span>Data Analyst</span>
                <span>Full-Stack Web Developer</span>
                <span>Laptop & Phone Technician</span>
              </div>

              <div className="hero-actions">
                <button
                  className="primary-button"
                  onClick={() => scrollToSection("services")}
                >
                  Explore My Services
                  <ArrowIcon />
                </button>

                <a
                  className="secondary-button"
                  href="https://wa.me/254784975138?text=Hello%20Osmond%2C%20I%20would%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noreferrer"
                >
                  <WhatsAppIcon />
                  Talk on WhatsApp
                </a>
              </div>

              <div className="hero-meta">
                <div>
                  <strong>DATA & BI</strong>
                  <span>Insight driven</span>
                </div>

                <div>
                  <strong>WEB & IT</strong>
                  <span>Technology focused</span>
                </div>

                <div>
                  <strong>KENYA</strong>
                  <span>Open to opportunities</span>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="visual-orbit orbit-one" />
              <div className="visual-orbit orbit-two" />
              <div className="visual-orbit orbit-three" />

              <div className="hero-glow" />

              <div className="profile-frame">
                <div className="profile-image">
                  {/* =================================================
                      WHEN YOU HAVE YOUR PHOTO:
                      Put the image here as:
                      public/osmond-photo.jpg

                      Then replace the OALogo below with:

                      <img
                        src="/osmond-photo.jpg"
                        alt="Osmond Ajwang' Odera"
                      />
                      ================================================= */}

                  <OALogo size={170} light />

                  <div className="profile-initials">OA</div>
                </div>

                <div className="profile-caption">
                  <span>OSMOND AJWANG' ODERA</span>
                  <strong>Technology • Data • Systems</strong>
                </div>
              </div>

              <div className="floating-card floating-card-top">
                <span className="floating-icon">01</span>
                <div>
                  <strong>DATA & BI</strong>
                  <small>Turning data into insight</small>
                </div>
              </div>

              <div className="floating-card floating-card-bottom">
                <span className="status-dot" />
                <div>
                  <strong>AVAILABLE</strong>
                  <small>For projects & opportunities</small>
                </div>
              </div>
            </div>
          </div>

          <button
            className="scroll-indicator"
            onClick={() => scrollToSection("about")}
            aria-label="Scroll to about"
          >
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-line" />
          </button>
        </section>

        {/* ===================================================
            ABOUT
            =================================================== */}

        <section id="about" className="section about-section">
          <div className="section-container">
            <div className="section-heading">
              <span className="section-number">01</span>

              <div>
                <span className="section-label">ABOUT ME</span>

                <h2>
                  Technology should
                  <br />
                  <span>solve real problems.</span>
                </h2>
              </div>
            </div>

            <div className="about-grid">
              <div className="about-main">
                <p className="large-text">
                  I am a Computer Science graduate with hands-on experience
                  across <strong>ICT support, information systems, data
                  analytics, web development and technical operations.</strong>
                </p>

                <p>
                  My work sits at the intersection of people, technology and
                  information. I enjoy understanding a problem, breaking it
                  down and building a practical solution that people can
                  actually use.
                </p>

                <p>
                  From troubleshooting a laptop or phone to developing
                  dashboards and web applications, my approach is simple:
                  understand the need, build carefully and keep improving.
                </p>

                <button
                  className="text-button"
                  onClick={() => scrollToSection("experience")}
                >
                  Explore My Experience
                  <ArrowIcon />
                </button>
              </div>

              <div className="expertise-panel">
                <div className="expertise-header">
                  <span>CORE EXPERTISE</span>
                  <OALogo size={34} />
                </div>

                <div className="expertise-list">
                  {[
                    "Computer Science",
                    "Information Systems",
                    "Data Analytics",
                    "Business Intelligence",
                    "Full-Stack Development",
                    "IT Support",
                    "Network Administration",
                    "Laptop & Phone Repair",
                  ].map((item, index) => (
                    <div key={item} className="expertise-item">
                      <span>0{index + 1}</span>
                      <strong>{item}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <strong>1+</strong>
                <span>Years Professional Experience</span>
              </div>

              <div className="stat-card">
                <strong>4000+</strong>
                <span>Users Supported</span>
              </div>

              <div className="stat-card">
                <strong>10+</strong>
                <span>Projects & Concepts</span>
              </div>

              <div className="stat-card">
                <strong>100%</strong>
                <span>Commitment to the Work</span>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================
            SERVICES
            =================================================== */}

        <section id="services" className="section services-section">
          <div className="section-container">
            <div className="section-heading services-heading">
              <span className="section-number">02</span>

              <div>
                <span className="section-label">WHAT I DO</span>

                <h2>
                  Practical technology
                  <br />
                  <span>for real-world needs.</span>
                </h2>
              </div>
            </div>

            <div className="services-grid">
              {services.map((service) => (
                <article className="service-card" key={service.number}>
                  <div className="service-top">
                    <span>{service.number}</span>

                    <ArrowIcon />
                  </div>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <div className="tag-row">
                    {service.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================
            EXPERIENCE
            =================================================== */}

        <section id="experience" className="section experience-section">
          <div className="section-container">
            <div className="section-heading">
              <span className="section-number">03</span>

              <div>
                <span className="section-label">EXPERIENCE</span>

                <h2>
                  Learning by
                  <br />
                  <span>doing.</span>
                </h2>
              </div>
            </div>

            <div className="experience-list">
              {experiences.map((experience, index) => (
                <article className="experience-item" key={experience.role}>
                  <div className="experience-index">
                    0{index + 1}
                  </div>

                  <div className="experience-period">
                    {experience.period}
                  </div>

                  <div className="experience-content">
                    <span>{experience.company}</span>
                    <h3>{experience.role}</h3>
                    <p>{experience.description}</p>

                    <div className="technology-list">
                      {experience.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================
            PROJECTS
            =================================================== */}

        <section id="projects" className="section projects-section">
          <div className="section-container">
            <div className="section-heading projects-heading">
              <span className="section-number">04</span>

              <div>
                <span className="section-label">SELECTED WORK</span>

                <h2>
                  Ideas turned
                  <br />
                  <span>into digital products.</span>
                </h2>
              </div>
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <div className="project-number">{project.number}</div>

                  <div className="project-category">
                    {project.category}
                  </div>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="project-stack">
                    {project.stack.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  <div className="project-arrow">
                    <ArrowIcon />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================
            DATA + AI
            =================================================== */}

        <section className="section intelligence-section">
          <div className="section-container">
            <div className="intelligence-grid">
              <div>
                <span className="section-label">DATA & AI</span>

                <h2>
                  From raw data
                  <br />
                  <span>to useful intelligence.</span>
                </h2>

                <p>
                  My current professional direction combines data analytics,
                  business intelligence, software development and emerging AI
                  technologies.
                </p>

                <button
                  className="primary-button"
                  onClick={() => scrollToSection("contact")}
                >
                  Start a Conversation
                  <ArrowIcon />
                </button>
              </div>

              <div className="data-visual">
                <div className="data-grid">
                  {Array.from({ length: 36 }).map((_, index) => (
                    <span
                      key={index}
                      className={`data-dot data-dot-${(index % 5) + 1}`}
                    />
                  ))}
                </div>

                <div className="data-center">
                  <OALogo size={95} light />

                  <span>OA</span>
                  <small>DATA / AI / SYSTEMS</small>
                </div>

                <div className="data-label label-one">
                  SQL
                </div>

                <div className="data-label label-two">
                  PYTHON
                </div>

                <div className="data-label label-three">
                  BI
                </div>

                <div className="data-label label-four">
                  AI
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================
            CONTACT
            =================================================== */}

        <section id="contact" className="section contact-section">
          <div className="section-container">
            <div className="contact-box">
              <div className="contact-main">
                <span className="section-label">CONTACT</span>

                <h2>
                  Have an idea?
                  <br />
                  <span>Let's build it.</span>
                </h2>

                <p>
                  Whether you need technical support, a website, data
                  analytics, a dashboard, device assistance or a technology
                  conversation, let's talk.
                </p>

                <a
                  className="primary-button"
                  href="https://wa.me/254784975138?text=Hello%20Osmond%2C%20I%20would%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noreferrer"
                >
                  <WhatsAppIcon />
                  Message Me on WhatsApp
                </a>
              </div>

              <div className="contact-details">
                <a href="mailto:callmeosmond@gmail.com">
                  <span className="contact-icon">
                    <MailIcon />
                  </span>

                  <div>
                    <small>EMAIL</small>
                    <strong>callmeosmond@gmail.com</strong>
                  </div>
                </a>

                <a href="tel:+254784975138">
                  <span className="contact-icon">
                    <PhoneIcon />
                  </span>

                  <div>
                    <small>PHONE</small>
                    <strong>+254 784 975 138</strong>
                  </div>
                </a>

                <a
                  href="https://wa.me/254784975138"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="contact-icon">
                    <WhatsAppIcon />
                  </span>

                  <div>
                    <small>WHATSAPP</small>
                    <strong>+254 784 975 138</strong>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =====================================================
          FOOTER
          ===================================================== */}

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <OALogo size={42} light />

            <div>
              <strong>OSMOND AJWANG' ODERA</strong>
              <span>Technology • Data • Systems</span>
            </div>
          </div>

          <p>
            © {new Date().getFullYear()} Osmond Ajwang' Odera. Built with
            technology and purpose.
          </p>

          <button
            className="back-top"
            onClick={() => scrollToSection("home")}
          >
            BACK TO TOP
            <ArrowIcon />
          </button>
        </div>
      </footer>
    </div>
  );
}

export default App;