import { useEffect, useState } from "react";
import visionImage from "./assets/2D-AI.jpg";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

const projects = [
  {
    title: "Elyon Prefab Private Limited",
    tag: "Running Full-Stack Project",
    description:
      "Building a live React/Vite business website for a prefab and structural services company with lead capture, quote inquiry flow, analytics setup, Google Sheets logging, and email alert delivery.",
    stack: ["React", "Vite", "Google Apps Script", "Google Sheets", "Automations"],
    links: [{ label: "GitHub", href: "https://github.com/AkshayDuggirala12/ELYON" }],
  },
  {
    title: "2D AI Plan Generator",
    tag: "Own Project",
    description:
      "Built a FastAPI backend and Android app for vastu-aware 2D floor planning, with generated SVG previews, DXF export support, JSON responses, and mobile result rendering through WebView.",
    stack: ["FastAPI", "Android", "SVG", "DXF", "Vastu"],
    links: [
      { label: "Backend", href: "https://github.com/AkshayDuggirala12/A-D-C-app" },
      { label: "Android", href: "https://github.com/AkshayDuggirala12/A-D-C-Android" },
    ],
  },
  {
    title: "Akshay Gym",
    tag: "Own Project",
    description:
      "Created a full gym platform with FastAPI backend, Android app, JWT login, assigned workout and diet plans, weekly progress tracking, and a deployed backend on PythonAnywhere.",
    stack: ["FastAPI", "Jetpack Compose", "JWT", "Tracking"],
    links: [
      { label: "Backend", href: "https://github.com/AkshayDuggirala12/H-G" },
      { label: "Android", href: "https://github.com/AkshayDuggirala12/AH-G" },
    ],
  },
  {
    title: "Star Freight",
    tag: "Startup Job Project",
    description:
      "Worked on a production freight management system with FastAPI backend, React web app, and Android application featuring login, freight entry, payables, settlements, mills, agents, and reports.",
    stack: ["FastAPI", "React", "Android", "PostgreSQL"],
    links: [
      { label: "Android", href: "https://github.com/Raja-Business-Consulting-Machines/StartFreight_android" },
      { label: "Web", href: "https://github.com/Raja-Business-Consulting-Machines/freight_app_web" },
      { label: "Play Store", href: "https://play.google.com/store/apps/details?id=com.ssst.paddybrokerage" },
    ],
  },
];

const strengths = [
  "Fast learner with a CSE & DevOps mindset",
  "Full-stack builder (Backend, Web, Android)",
  "AI tools & prompt engineering to ship faster",
  "Real-world product experience",
];

function App() {
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [contactStatus, setContactStatus] = useState("");

  useEffect(() => {
    const sessionKey = "akshay-portfolio-session-id";
    let sessionId = localStorage.getItem(sessionKey);

    if (!sessionId) {
      sessionId = crypto.randomUUID();
      localStorage.setItem(sessionKey, sessionId);
    }

    const payload = {
      session_id: sessionId,
      page: window.location.pathname || "/",
      referrer: document.referrer || null,
      user_agent: navigator.userAgent,
    };

    fetch(`${API_BASE_URL}/api/visits/track`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).catch(() => null);
  }, []);

  function handleContactChange(event) {
    const { name, value } = event.target;
    setContactForm((current) => ({ ...current, [name]: value }));
  }

  async function handleContactSubmit(event) {
    event.preventDefault();
    setContactStatus("Sending...");

    try {
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactForm),
      });

      if (!response.ok) throw new Error("Failed to send message");

      setContactStatus("Message sent successfully ✨");
      setContactForm({ name: "", email: "", message: "" });
    } catch {
      setContactStatus("Could not send message. Please try WhatsApp!");
    }
  }

  return (
    <div className="page-shell">
      <nav className="topbar glass-panel">
        <span className="brand">AKSHAY DUGGIRALA</span>
        <div className="nav-actions">
          <a
            href="https://github.com/AkshayDuggirala12"
            target="_blank"
            rel="noreferrer"
            className="icon-link"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/akshay-duggirala-051502248/"
            target="_blank"
            rel="noreferrer"
            className="icon-link"
          >
            LinkedIn
          </a>
          <a href="#contact" className="nav-link primary-btn-small">
            Let&apos;s Connect
          </a>
        </div>
      </nav>

      <main>
        <header className="hero-grid">
          <section className="hero-copy glass-panel large-radius">
            <div className="badge pulse-badge">Open to Software Roles</div>
            <h1>Full-stack, Android & AI apps for real businesses.</h1>
            <p className="lead">
              I&apos;m a Computer Science & Engineering (DevOps) graduate from K
              L University (2025). I build scalable backends, modern
              frontends, and mobile experiences.
            </p>

            <div className="cta-row">
              <a className="btn solid-btn" href="#projects">
                Explore Work
              </a>
              <a className="btn glass-btn" href="#vision">
                My Vision
              </a>
            </div>
          </section>

          <aside className="hero-panel">
            <div className="stat-card accent-card large-radius glass-panel">
              <span className="stat-label">Hiring Focus</span>
              <strong>Full-Stack Dev</strong>
              <p>Backend, React, Android & AI.</p>
            </div>
            <div className="stat-card large-radius glass-panel">
              <span className="stat-label">Direct Contact</span>
              <a href="mailto:2100031105cseh@gmail.com" className="contact-text">
                2100031105cseh@gmail.com
              </a>
              <a href="tel:+919346267529" className="contact-text">
                +91 9346267529
              </a>
            </div>
          </aside>
        </header>

        <section className="section" id="about">
          <div className="section-heading">
            <span className="eyebrow">My Edge</span>
            <h2>From campus to production</h2>
          </div>
          <div className="story-card glass-panel large-radius">
            <p>
              I build practical products across backend, web, and Android,
              using AI to move faster and deliver real business value.
            </p>
            <div className="strength-list">
              {strengths.map((item) => (
                <div className="chip glass-chip" key={item}>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-heading">
            <span className="eyebrow">Portfolio</span>
            <h2>Products I&apos;ve Built</h2>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card glass-panel medium-radius" key={project.title}>
                <span className="project-tag">{project.tag}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="stack-row">
                  {project.stack.map((item) => (
                    <span className="chip subtle-chip" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
                {project.links && (
                  <div className="project-links">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="link-pill"
                      >
                        {link.label} ↗
                      </a>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="vision">
          <div className="section-heading">
            <span className="eyebrow">The Future</span>
            <h2>Civil-Tech Ecosystem</h2>
          </div>
          <div className="vision-layout">
            <div className="vision-card large image-card large-radius glass-panel">
              <img src={visionImage} alt="Civil-tech app concept" />
              <div className="image-overlay glass-panel">
                <span className="vision-image-tag">Product Vision</span>
                <p>Scan land, generate vastu plans, and connect builders seamlessly.</p>
              </div>
            </div>
            <div className="vision-card glass-panel medium-radius">
              <div className="icon-circle">1</div>
              <h3>Scan Land</h3>
              <p>Capture site measurements.</p>
            </div>
            <div className="vision-card glass-panel medium-radius">
              <div className="icon-circle">2</div>
              <h3>AI Vastu</h3>
              <p>Smart floor plan generation.</p>
            </div>
            <div className="vision-card glass-panel medium-radius">
              <div className="icon-circle">3</div>
              <h3>Execution</h3>
              <p>Match with verified local builders.</p>
            </div>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="contact-grid">
            <div className="contact-info large-radius">
              <h2>Open to roles, freelance work, and product conversations.</h2>
              <p>
                Whether it&apos;s a hiring conversation, freelance gig, or
                architecture chat, my inbox is open.
              </p>
              <div className="contact-links">
                <a
                  href="https://wa.me/919346267529"
                  target="_blank"
                  rel="noreferrer"
                  className="btn solid-btn whatsapp"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <form className="contact-form glass-panel large-radius" onSubmit={handleContactSubmit}>
              <div className="input-group">
                <label>Name</label>
                <input
                  name="name"
                  placeholder="John Doe"
                  value={contactForm.name}
                  onChange={handleContactChange}
                  required
                />
              </div>
              <div className="input-group">
                <label>Email</label>
                <input
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  value={contactForm.email}
                  onChange={handleContactChange}
                  required
                />
              </div>
              <div className="input-group">
                <label>Message</label>
                <textarea
                  name="message"
                  placeholder="How can we work together?"
                  value={contactForm.message}
                  onChange={handleContactChange}
                  rows="4"
                  required
                />
              </div>
              <button className="btn solid-btn submit-btn" type="submit">
                Send Message ↗
              </button>
              {contactStatus && <p className="form-status">{contactStatus}</p>}
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
