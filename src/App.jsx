
import React, { useEffect, useState } from "react";

// ==========================================
// AUTOMATIC CERTIFICATE DETECTION
// ==========================================

const certificateImages = import.meta.glob(
  "./assets/certificates/*.{png,jpg,jpeg,webp}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

const certificates = Object.entries(certificateImages)
  .sort(([a], [b]) =>
    a.localeCompare(b, undefined, { numeric: true })
  )
  .map(([path, image]) => {
    const filename = path
      .split("/")
      .pop()
      .replace(/\.[^.]+$/, "");

    return {
      title: filename
        .replace(/[_-]/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase()),
      issuer: "Certificate",
      date: "",
      image,
    };
  });

// ==========================================
// PROJECTS
// ==========================================

const projects = [
  {
    title: "IP-SAKTI SAHAYAK",
    type: "SMART INDIA HACKATHON PROJECT",
    number: "01",
    description:
      "A multilingual, RAG-based AI assistant that provides source-cited Intellectual Property and regulatory guidance for Ayurveda across national and international regimes.",
    tags: ["React", "FastAPI", "Python", "RAG", "Gemini", "ChromaDB"],
    github: "",
    demo: "",
    accent: "violet",
  },
  {
    title: "DSA Practice",
    type: "C PROGRAMMING",
    number: "02",
    description:
      "A collection of beginner-friendly implementations covering arrays, searching, insertion, deletion, linked lists, stacks and other core data-structure concepts.",
    tags: ["C", "DSA", "Algorithms"],
    github: "",
    demo: "",
    accent: "cyan",
  },
  {
    title: "Personal Portfolio",
    type: "WEB DEVELOPMENT",
    number: "03",
    description:
      "A responsive personal portfolio website designed to showcase my skills, projects, achievements and learning journey.",
    tags: ["React", "JavaScript", "CSS", "Vite"],
    github: "https://github.com/roboworld018-somu/my-portfolio",
    demo: "https://my-portfolio-ten-eta-dkdsfitepk.vercel.app/",
    accent: "pink",
  },
];

// ==========================================
// SKILLS
// ==========================================

const skills = [
  {
    group: "LANGUAGES",
    items: ["C", "Python", "JavaScript", "HTML5", "CSS3"],
  },
  {
    group: "FRAMEWORKS & TOOLS",
    items: ["React", "FastAPI", "Git", "GitHub", "Vite"],
  },
  {
    group: "AI & CONCEPTS",
    items: [
      "RAG",
      "Gemini API",
      "ChromaDB",
      "Data Structures",
      "Algorithms",
    ],
  },
];

// ==========================================
// ACHIEVEMENTS
// ==========================================

const achievements = [
  {
    date: "2026",
    title: "SIH Internal Hackathon — Shortlisted",
    text: "Worked with my team on IP-SAKTI SAHAYAK, an AI-powered solution for Ayurveda IP and regulatory guidance.",
  },
  {
    date: "2026",
    title: "Zero to Hackathon: Build & Break",
    text: "Participated in a hands-on workshop focused on hackathons, project building, innovation and problem-solving.",
  },
  {
    date: "ONGOING",
    title: "Continuous Learning",
    text: "Practising DSA, web development, Python and AI/RAG concepts through projects and coursework.",
  },
];

// ==========================================
// SECTION HEADING COMPONENT
// ==========================================

function SectionHeading({ index, label, title, subtitle }) {
  return (
    <div className="section-heading reveal">
      <span className="section-index">{index}</span>

      <div>
        <p className="eyebrow">{label}</p>
        <h2>{title}</h2>

        {subtitle && (
          <p className="section-subtitle">{subtitle}</p>
        )}
      </div>
    </div>
  );
}

// ==========================================
// MAIN APP
// ==========================================

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      const max =
        document.documentElement.scrollHeight - window.innerHeight;

      setScrollProgress(
        max > 0 ? (window.scrollY / max) * 100 : 0
      );
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    const revealObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        }),
      { threshold: 0.12 }
    );

    document
      .querySelectorAll(".reveal")
      .forEach((el) => revealObserver.observe(el));

    const sectionObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }),
      { rootMargin: "-35% 0px -55% 0px" }
    );

    document
      .querySelectorAll("main section[id]")
      .forEach((el) => sectionObserver.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const navItems = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Achievements",
    "Certificates",
    "Contact",
  ];

  return (
    <div className="site-shell">
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="noise-overlay" aria-hidden="true" />

      {/* NAVIGATION */}

      <header className="navbar">
        <a
          href="#home"
          className="brand"
          onClick={closeMenu}
          aria-label="Bidyut home"
        >
          <span className="brand-mark">
            B<span>.</span>
          </span>

          <span className="brand-name">
            BIDYUT<span>_</span>
          </span>
        </a>

        <button
          className={`menu-btn ${menuOpen ? "menu-open" : ""}`}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>

        <nav
          className={`nav-links ${menuOpen ? "open" : ""}`}
          aria-label="Main navigation"
        >
          {navItems.map((item) => {
            const id = item.toLowerCase();

            return (
              <a
                key={item}
                href={`#${id}`}
                className={activeSection === id ? "active" : ""}
                onClick={closeMenu}
              >
                {item}
              </a>
            );
          })}

          <a
            className="nav-resume"
            href="/Bidyut_Mondal_Resume.pdf"
            download="Bidyut_Mondal_Resume.pdf"
          >
            Resume <span>↗</span>
          </a>
        </nav>
      </header>

      <main>

        {/* HERO SECTION */}

        <section id="home" className="hero section-wrap">
          <div className="hero-gridline" aria-hidden="true" />

          <div className="hero-copy">
            <div className="status-pill reveal">
              <span className="status-dot" />
              AVAILABLE TO LEARN & COLLABORATE
            </div>

            <p className="eyebrow hero-kicker reveal">
              HELLO, WORLD! I'M
            </p>

            <h1 className="hero-title reveal">
              Bidyut
              <br />
              <span>Mondal</span>
              <i className="title-cursor">_</i>
            </h1>

            <div className="hero-role reveal">
              <span className="role-line" />
              <h2>
                Computer Science Student
                <span> • </span>
                Developer
              </h2>
            </div>

            <p className="hero-text reveal">
              I turn curiosity into code, ideas into experiments,
              and challenges into opportunities to build something useful.
            </p>

            <div className="hero-actions reveal">
              <a className="btn btn-primary" href="#projects">
                Explore Projects <span>↗</span>
              </a>

              <a className="btn btn-ghost" href="#contact">
                Let's Connect <span>→</span>
              </a>
            </div>

            <div className="hero-socials reveal">
              <a
                href="https://github.com/roboworld018-somu"
                target="_blank"
                rel="noreferrer"
              >
                GITHUB ↗
              </a>

              <a
                href="https://www.linkedin.com/in/bidyut-mondal-6591893b2"
                target="_blank"
                rel="noreferrer"
              >
                LINKEDIN ↗
              </a>

              <a href="mailto:bidyutm162@gmail.com">
                EMAIL ↗
              </a>
            </div>
          </div>

          <div className="hero-visual reveal">
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />
            <div className="orbit-core">
              <span>BM</span>
            </div>

            <div className="visual-card">
              <div className="visual-card-top">
                <span>PROFILE / 001</span>
                <span className="live-indicator">● ONLINE</span>
              </div>

              <div className="portrait-frame">
                <img
                  src="/profile.png"
                  alt="Bidyut Mondal"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                <div className="portrait-fallback">
                  B<span>M</span>
                </div>

                <div className="portrait-scan" />
              </div>

              <div className="visual-card-bottom">
                <div>
                  <strong>BUILDING.</strong>
                  <strong>LEARNING.</strong>
                  <strong>INNOVATING.</strong>
                </div>

                <span>CS STUDENT / DEVELOPER</span>
              </div>
            </div>

            <div className="floating-chip chip-code">
              <span>⌘</span> CODE / CREATE
            </div>

            <div className="floating-chip chip-ai">
              <span>✳</span> AI + WEB
            </div>

            <div className="coordinate-label">
              23°N / 87°E
              <br />
              INDIA
            </div>
          </div>

          <a href="#about" className="scroll-cue">
            <span />
            SCROLL TO EXPLORE
          </a>

          <div className="hero-side-note">
            PORTFOLIO — 2026
          </div>
        </section>

        {/* ABOUT SECTION */}

        <section
          id="about"
          className="section-wrap content-section"
        >
          <SectionHeading
            index="01"
            label="ABOUT ME / THE HUMAN BEHIND THE CODE"
            title={
              <>
                Curious by nature.
                <br />
                <span className="gradient-text">
                  Driven to build.
                </span>
              </>
            }
          />

          <div className="about-grid">
            <div className="about-copy reveal">
              <p className="lead-copy">
                I am a Computer Science student interested in
                software development, artificial intelligence
                and problem-solving.
              </p>

              <p>
                I learn best by building projects, participating
                in hackathons, exploring new technologies and
                improving my fundamentals step by step.
              </p>

              <p>
                My current focus is strengthening my programming,
                web development, DSA and AI/RAG skills while
                creating projects that solve practical problems.
              </p>

              <div className="about-signature">
                ONE LINE AT A TIME <span>✳</span>
              </div>
            </div>

            <div className="about-facts reveal">
              {[
                ["CURRENT FOCUS", "Software Development"],
                ["INTERESTS", "AI / Web / DSA"],
                ["LEARNING NOW", "React / Python / RAG"],
                ["MY APPROACH", "Learn by Building"],
              ].map(([label, value], i) => (
                <div className="fact-row" key={label}>
                  <span className="fact-number">
                    0{i + 1}
                  </span>

                  <span className="fact-label">
                    {label}
                  </span>

                  <strong>{value}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}

        <section
          id="skills"
          className="section-wrap content-section skills-section"
        >
          <SectionHeading
            index="02"
            label="TECH STACK / MY TOOLKIT"
            title={
              <>
                Tools of the{" "}
                <span className="gradient-text">trade.</span>
              </>
            }
            subtitle="Technologies and concepts I explore to bring ideas to life."
          />

          <div className="skill-groups">
            {skills.map((group, i) => (
              <div
                className="skill-group reveal"
                key={group.group}
              >
                <div className="skill-group-head">
                  <span>0{i + 1}</span>
                  <h3>{group.group}</h3>
                  <span className="group-cross">✳</span>
                </div>

                <div className="skill-list">
                  {group.items.map((skill, j) => (
                    <span
                      className="skill-chip"
                      key={skill}
                      style={{ "--delay": `${j * 65}ms` }}
                    >
                      {skill}
                      <i>↗</i>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS SECTION */}

        <section
          id="projects"
          className="section-wrap content-section"
        >
          <SectionHeading
            index="03"
            label="SELECTED WORK / EXPERIMENTS"
            title={
              <>
                Ideas made{" "}
                <span className="gradient-text">real.</span>
              </>
            }
            subtitle="A few projects from my learning and building journey."
          />

          <div className="project-grid">
            {projects.map((project) => (
              <article
                className={`project-card ${project.accent} reveal`}
                key={project.title}
              >
                <div className="project-card-head">
                  <span>PROJECT_{project.number}</span>
                  <span className="project-arrow">↗</span>
                </div>

                <div className="project-art" aria-hidden="true">
                  <div className="art-orbit" />
                  <div className="art-core">
                    {project.number}
                  </div>
                  <span className="art-cross">✳</span>
                </div>

                <p className="project-type">
                  {project.type}
                </p>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="project-links">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      SOURCE CODE ↗
                    </a>
                  ) : (
                    <span className="link-pending">
                      SOURCE LINK TO BE ADDED
                    </span>
                  )}

                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      LIVE DEMO ↗
                    </a>
                  ) : (
                    <span className="link-pending">
                      DEMO LINK TO BE ADDED
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ACHIEVEMENTS SECTION */}

        <section
          id="achievements"
          className="section-wrap content-section achievements-section"
        >
          <SectionHeading
            index="04"
            label="MILESTONES / KEEP MOVING"
            title={
              <>
                Progress over{" "}
                <span className="gradient-text">
                  perfection.
                </span>
              </>
            }
          />

          <div className="timeline">
            {achievements.map((item, i) => (
              <article
                className="timeline-item reveal"
                key={item.title}
              >
                <div className="timeline-marker">
                  <span>0{i + 1}</span>
                </div>

                <div className="timeline-content">
                  <p className="timeline-date">
                    {item.date}
                  </p>

                  <h3>{item.title}</h3>

                  <p>{item.text}</p>
                </div>

                <span className="timeline-star">✳</span>
              </article>
            ))}
          </div>
        </section>

        {/* AUTOMATIC CERTIFICATE GALLERY */}

        <section
          id="certificates"
          className="section-wrap content-section"
        >
          <SectionHeading
            index="05"
            label="CERTIFICATES / CONTINUOUS LEARNING"
            title={
              <>
                Proof of{" "}
                <span className="gradient-text">
                  curiosity.
                </span>
              </>
            }
            subtitle="A collection of learning milestones and certificates."
          />

          {certificates.length > 0 ? (
            <div className="certificate-grid">
              {certificates.map((certificate, i) => (
                <article
                  className="certificate-card reveal"
                  key={certificate.image}
                >
                  <a
                    className="certificate-preview"
                    href={certificate.image}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${certificate.title}`}
                  >
                    <img
                      src={certificate.image}
                      alt={certificate.title}
                      loading="lazy"
                    />

                    <span className="certificate-overlay">
                      VIEW CERTIFICATE ↗
                    </span>

                    <span className="certificate-count">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </a>

                  <div className="certificate-info">
                    {certificate.date && (
                      <span>{certificate.date}</span>
                    )}

                    <h3>{certificate.title}</h3>

                    <p>{certificate.issuer}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="certificate-empty reveal">
              <p>
                No certificates added yet. Add certificate
                images to the certificates folder.
              </p>
            </div>
          )}
        </section>

        {/* CONTACT SECTION */}

        <section
          id="contact"
          className="section-wrap contact-section"
        >
          <div className="contact-panel reveal">
            <div
              className="contact-grid-art"
              aria-hidden="true"
            />

            <div className="contact-panel-content">
              <p className="eyebrow">
                06 / CONTACT — OPEN CHANNEL
              </p>

              <h2>
                Have an idea?
                <br />
                <span>Let's make it happen.</span>
              </h2>

              <p className="contact-intro">
                Have a project idea, internship opportunity
                or just want to connect? Feel free to reach out.
              </p>

              <a
                className="btn btn-primary contact-cta"
                href="mailto:bidyutm162@gmail.com"
              >
                Start a conversation <span>↗</span>
              </a>

              <div className="contact-links">
                <a href="mailto:bidyutm162@gmail.com">
                  BIDYUTM162@GMAIL.COM
                </a>

                <a
                  href="https://github.com/roboworld018-somu"
                  target="_blank"
                  rel="noreferrer"
                >
                  GITHUB ↗
                </a>

                <a
                  href="https://www.linkedin.com/in/bidyut-mondal-6591893b2"
                  target="_blank"
                  rel="noreferrer"
                >
                  LINKEDIN ↗
                </a>
              </div>
            </div>

            <div className="contact-stamp">
              LET'S
              <br />
              BUILD<span>✳</span>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}

      <footer className="footer">
        <a href="#home" className="footer-brand">
          B<span>.</span> BIDYUT MONDAL
        </a>

        <p>
          © {new Date().getFullYear()} /
          DESIGNED & BUILT WITH CURIOSITY
        </p>

        <a href="#home" className="back-top">
          BACK TO TOP ↑
        </a>
      </footer>
    </div>
  );
}

export default App;
