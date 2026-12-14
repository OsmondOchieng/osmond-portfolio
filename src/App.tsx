
import { useEffect, useState } from "react";
import "./index.css";

type SectionId =
  | "home"
  | "about"
  | "services"
  | "experience"
  | "projects"
  | "intelligence"
  | "contact";

const EMAIL = "ochiengajwang21@gmail.com";
const PHONE = "+254 784 975 138";

const WHATSAPP_URL =
  "https://wa.me/254784975138?text=Hello%20Osmond%2C%20I%20would%20like%20to%20discuss%20a%20project";

const navItems: { label: string; id: SectionId }[] = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Services", id: "services" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Data & AI", id: "intelligence" },
  { label: "Contact", id: "contact" },
];

const services = [
  {
    icon: "▦",
    title: "Information Systems",
    description:
      "Practical information systems support, administration and solutions that help organisations work more effectively.",
  },
  {
    icon: "▥",
    title: "Data Analytics & Business Intelligence",
    description:
      "Turning raw data into meaningful insights, reports and dashboards that support better decisions.",
  },
  {
    icon: "⌘",
    title: "Full-Stack Web Development",
    description:
      "Modern, responsive web experiences built around usability, performance and real business needs.",
  },
  {
    icon: "⌁",
    title: "Laptop Repair & Maintenance",
    description:
      "Computer troubleshooting, maintenance, software installation and practical technical support.",
  },
  {
    icon: "▣",
    title: "Phone Repair & Support",
    description:
      "Mobile device troubleshooting, software support and assistance with everyday phone technology.",
  },
  {
    icon: "◉",
    title: "Remote IT Support",
    description:
      "Reliable technical assistance, problem-solving and guidance for individuals and organisations.",
  },
  {
    icon: "✎",
    title: "CV & Resume Optimization",
    description:
      "Clear, professional CV presentation and improvement to help communicate your skills and experience.",
  },
  {
    icon: "▤",
    title: "Professional Documents",
    description:
      "Well-structured business documents, reports, proposals and other professional materials.",
  },
  {
    icon: "✧",
    title: "Presentations & Design",
    description:
      "Engaging presentations and visual communication materials designed to make ideas easier to understand.",
  },
];

const experiences = [
  {
    number: "01",
    period: "July 2026 – Present",
    organisation: "CPF Group",
    role: "Data Analytics & Business Intelligence Intern",
    description:
      "Contributing to data analytics and business intelligence initiatives, including dashboard development, data integration and the use of technology to support organisational decision-making.",
    technologies: ["React.js", "SQL", "Python", "JavaScript", "Data Analytics"],
  },
  {
    number: "02",
    period: "March – April 2026",
    organisation: "Kenya Institute of Special Education (KISE)",
    role: "External ICT Facilitator",
    description:
      "Supported ICT learning and facilitation activities, helping participants understand and apply relevant information and communication technology skills.",
    technologies: ["ICT Training", "Digital Skills", "Technical Support"],
  },
  {
    number: "03",
    period: "March 2025 – March 2026",
    organisation: "Public Service Commission / KISE",
    role: "ICT Intern",
    description:
      "Provided ICT support to more than 4,000 KISE users, assisted with information systems, troubleshooting, network support and day-to-day technical operations.",
    technologies: ["ICT Support", "LAN", "ERP", "Systems Administration"],
  },
  {
    number: "04",
    period: "September – December 2023",
    organisation: "Masinde Muliro University of Science and Technology",
    role: "ICT Attachment",
    description:
      "Gained practical exposure to ICT operations, technical support, troubleshooting and the use of information technology in an organisational environment.",
    technologies: ["IT Support", "Troubleshooting", "Computer Systems"],
  },
];

const projects = [
  {
    number: "01",
    category: "E-commerce & Technology",
    title: "WAAJ Marketplace",
    description:
      "A technology-powered African marketplace concept connecting buyers and sellers, with a long-term vision around payments, logistics, data and AI.",
    stack: ["React", "JavaScript", "CSS", "Vite"],
    link: "https://waaj-marketplace.vercel.app/",
    linkLabel: "Explore marketplace",
  },
  {
    number: "02",
    category: "Personal Brand & Web Development",
    title: "Osmond's Portfolio",
    description:
      "A personal professional platform showcasing my work across information systems, data analytics, technology and web development.",
    stack: ["React", "TypeScript", "CSS", "Vite"],
    link: "https://osmond-portfolio-ph7g7.vercel.app/",
    linkLabel: "View live website",
  },
  {
    number: "03",
    category: "Data & Business Intelligence",
    title: "Management Dashboards",
    description:
      "Dashboard development concepts focused on presenting business information, performance indicators and insights in a clear, useful format.",
    stack: ["React", "SQL", "Python", "Data Visualisation"],
    link: "",
    linkLabel: "Project concept",
  },
  {
    number: "04",
    category: "Productivity & Automation",
    title: "Proposal Generator",
    description:
      "A web-based concept exploring how structured information and automation can simplify the preparation of professional proposals.",
    stack: ["Web Development", "JavaScript", "UI Design"],
    link: "",
    linkLabel: "Project concept",
  },
];

function OALogo({ light = false }: { light?: boolean }) {
  return (
    <div
      className={`oa-logo ${light ? "oa-logo-light" : ""}`}
      aria-label="Osmond Ajwang' Odera logo"
    >
      <svg viewBox="0 0 100 100" fill="none" role="img">
        <path
          className="oa-logo-outer"
          d="M50 5 L91 28 L91 72 L50 95 L9 72 L9 28 Z"
        />
        <path
          className="oa-logo-inner"
          d="M50 17 L80 34 L80 66 L50 83 L20 66 L20 34 Z"
        />
        <path className="oa-logo-a" d="M29 69 L50 28 L71 69" />
        <path className="oa-logo-a-bar" d="M39 55 H61 L66 64 H34 Z" />
        <path className="oa-logo-a-core" d="M50 39 L57 53 H43 Z" />
      </svg>
    </div>
  );
}

function ThemeIcon({ darkMode }: { darkMode: boolean }) {
  return darkMode ? (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z" />
    </svg>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("osmond-theme") === "dark";
  });

  useEffect(() => {
    localStorage.setItem("osmond-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const closeMenu = () => setMenuOpen(false);

  const toggleTheme = () => {
    setDarkMode((current) => !current);
  };

  return (
    <div className={`site-shell ${darkMode ? "dark-mode" : "light-mode"}`}>
      <header className="navbar">
        <div className="nav-container">
          <a href="#home" className="brand" onClick={closeMenu}>
            <OALogo />
            <div className="brand-text">
              OSMOND AJWANG'
              <span>Technology • Data • Systems</span>
            </div>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              className="theme-toggle"
              type="button"
              onClick={toggleTheme}
              aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={darkMode}
              title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              <ThemeIcon darkMode={darkMode} />
            </button>

            <a
              className="nav-whatsapp"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
            >
              Let's Talk ↗
            </a>
          </div>

          <button
            className="mobile-menu-button"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((current) => !current)}
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>

        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}

            <button
              className="theme-toggle mobile-theme-toggle"
              type="button"
              onClick={toggleTheme}
              aria-pressed={darkMode}
            >
              <ThemeIcon darkMode={darkMode} />
              {darkMode ? "Switch to light mode" : "Switch to dark mode"}
            </button>

            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
              Contact me on WhatsApp ↗
            </a>
          </nav>
        )}
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-background-grid" />

          <div className="hero-container">
            <div className="hero-copy">
              <div className="eyebrow">
                <span className="eyebrow-line" />
                INFORMATION TECHNOLOGY PROFESSIONAL
              </div>

              <h1>
                Building with Technology.
                <br />
                Solving with <span>Data.</span>
                <br />
                Creating for People.
              </h1>

              <p className="hero-description">
                I'm Osmond Ajwang' Odera, a Computer Science graduate and
                technology professional working across information systems,
                data analytics, business intelligence and web development.
                I turn practical challenges into useful technology solutions.
              </p>

              <div className="hero-roles">
                <span>Information Systems</span>
                <span>Data Analyst</span>
                <span>Web Developer</span>
                <span>IT Support</span>
              </div>

              <div className="hero-actions">
                <a className="primary-button" href="#projects">
                  Explore My Work ↗
                </a>
                <a className="secondary-button" href="#contact">
                  Get In Touch
                </a>
              </div>

              <div className="hero-meta">
                <span>Based in Kenya</span>
                <span>Technology • Data • Innovation</span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-glow" />
              <div className="visual-orbit orbit-one" />
              <div className="visual-orbit orbit-two" />
              <div className="visual-orbit orbit-three" />

              <div className="profile-frame">
                <div className="profile-placeholder">
                  <OALogo light />
                  <span>OA</span>
                </div>
                <div className="profile-caption">
                  Osmond Ajwang' Odera
                </div>
              </div>

              <div className="floating-card floating-card-top">
                <span className="floating-icon">✦</span>
                Technology & Data
              </div>

              <div className="floating-card floating-card-bottom">
                <span className="status-dot" />
                Open to opportunities
              </div>
            </div>
          </div>

          <div className="scroll-indicator">
            SCROLL TO EXPLORE
            <span className="scroll-line" />
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="section-container">
            <div className="section-heading">
              <span className="section-number">01 / ABOUT ME</span>
              <h2>Technology with a human purpose.</h2>
              <p>
                I believe technology should do more than function. It should
                solve problems, create opportunities and make work easier.
              </p>
            </div>

            <div className="about-grid">
              <div className="about-main">
                <p className="large-text">
                  I connect technology, data and people to create practical
                  solutions that make a difference.
                </p>

                <p>
                  I hold a Bachelor of Science degree in Computer Science
                  from Kabarak University. My professional experience spans
                  ICT support, information systems, data analytics,
                  business intelligence and web development.
                </p>

                <p>
                  From supporting thousands of users to exploring modern
                  web technologies and data-driven solutions, I enjoy
                  understanding challenges and finding better ways to solve
                  them.
                </p>

                <a className="text-button" href="#contact">
                  Let's work together ↗
                </a>
              </div>

              <div className="expertise-panel">
                <div className="expertise-header">Areas of Expertise</div>
                <div className="expertise-list">
                  {[
                    "Computer Science",
                    "Information Systems",
                    "Data Analytics",
                    "Business Intelligence",
                    "Full-Stack Development",
                    "IT Support & Administration",
                    "Network Administration",
                    "Laptop & Phone Support",
                  ].map((item) => (
                    <div className="expertise-item" key={item}>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <strong>4,000+</strong>
                <span>Users supported</span>
              </div>
              <div className="stat-card">
                <strong>4+</strong>
                <span>Professional experiences</span>
              </div>
              <div className="stat-card">
                <strong>10+</strong>
                <span>Skills and technology areas</span>
              </div>
              <div className="stat-card">
                <strong>100%</strong>
                <span>Commitment to learning</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section services-section" id="services">
          <div className="section-container">
            <div className="section-heading services-heading">
              <span className="section-number">02 / WHAT I DO</span>
              <h2>Practical skills. Real solutions.</h2>
              <p>
                Technology and professional services designed to help
                individuals, teams and organisations move forward.
              </p>
            </div>

            <div className="services-grid">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <div className="service-top">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-container">
            <div className="section-heading">
              <span className="section-number">03 / EXPERIENCE</span>
              <h2>Where I've contributed.</h2>
              <p>
                My professional journey through ICT support, technology
                facilitation and data analytics.
              </p>
            </div>

            <div className="experience-list">
              {experiences.map((experience) => (
                <article className="experience-item" key={experience.number}>
                  <div className="experience-index">
                    {experience.number}
                  </div>

                  <div className="experience-period">
                    {experience.period}
                  </div>

                  <div className="experience-content">
                    <h3>{experience.organisation}</h3>
                    <h4>{experience.role}</h4>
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

        <section className="section projects-section" id="projects">
          <div className="section-container">
            <div className="section-heading projects-heading">
              <span className="section-number">04 / SELECTED WORK</span>
              <h2>Ideas becoming solutions.</h2>
              <p>
                A selection of projects and concepts reflecting my interests
                in technology, data, business and digital experiences.
              </p>
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <span className="project-number">
                    PROJECT / {project.number}
                  </span>

                  <span className="project-category">
                    {project.category}
                  </span>

                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="project-stack">
                    {project.stack.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  {project.link ? (
                    <a
                      className="project-arrow"
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.title}`}
                      title={project.linkLabel}
                    >
                      ↗
                    </a>
                  ) : (
                    <span className="project-arrow" aria-label="Concept">
                      ✦
                    </span>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="section intelligence-section"
          id="intelligence"
        >
          <div className="section-container">
            <div className="section-heading">
              <span className="section-number">05 / THE FUTURE</span>
              <h2>Exploring Data & Intelligence.</h2>
              <p>
                Building a deeper understanding of how data, automation
                and artificial intelligence can solve meaningful problems.
              </p>
            </div>

            <div className="intelligence-grid">
              <div className="data-visual">
                <div className="data-grid" />
                <span className="data-dot data-dot-1" />
                <span className="data-dot data-dot-2" />
                <span className="data-dot data-dot-3" />
                <span className="data-dot data-dot-4" />
                <span className="data-dot data-dot-5" />

                <div className="data-center">DATA</div>

                <span className="data-label label-one">Analytics</span>
                <span className="data-label label-two">AI</span>
                <span className="data-label label-three">Insights</span>
                <span className="data-label label-four">Innovation</span>
              </div>

              <div className="intelligence-copy">
                <h3>
                  From information to insight. From insight to impact.
                </h3>
                <p>
                  I am particularly interested in the intersection of
                  business intelligence, data engineering, machine learning
                  and artificial intelligence.
                </p>
                <p>
                  My goal is to keep developing the technical and analytical
                  skills needed to build intelligent, useful and responsible
                  technology solutions.
                </p>
                <a className="primary-button" href="#contact">
                  Connect With Me ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="section-container">
            <div className="contact-box">
              <div className="contact-main">
                <span className="section-number">06 / GET IN TOUCH</span>
                <h2>Have an idea? Let's make it happen.</h2>
                <p>
                  Whether you have a project, an opportunity, a technical
                  challenge or simply want to connect, I'd be glad to hear
                  from you.
                </p>

                <div className="hero-actions">
                  <a
                    className="primary-button"
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Chat on WhatsApp ↗
                  </a>

                  <a
                    className="secondary-button"
                    href={`mailto:${EMAIL}`}
                  >
                    Send an Email
                  </a>
                </div>
              </div>

              <div className="contact-details">
                <a href={`mailto:${EMAIL}`}>
                  <span className="contact-icon">✉</span>
                  <span>{EMAIL}</span>
                </a>

                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                  <span className="contact-icon">◉</span>
                  <span>{PHONE} · WhatsApp</span>
                </a>

                <div>
                  <span className="contact-icon">⌖</span>
                  <span>Kenya</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <OALogo light />
            <span>Osmond Ajwang' Odera</span>
          </div>

          <p>Technology • Data • Systems</p>

          <a className="back-top" href="#home">
            Back to top ↑
          </a>
        </div>

        <div className="footer-container footer-bottom">
          <p>
            © {new Date().getFullYear()} Osmond Ajwang' Odera. All rights
            reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
