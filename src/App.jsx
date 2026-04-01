import { useEffect, useState } from "react";
import visionImage from "./assets/2D-AI.jpg";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

const projects = [
  {
    title: "Elyon Prefab Private Limited",
    tag: "Running Full-Stack Project",
    description:
      "Building a live React/Vite business website for a prefab and structural services company with lead capture, quote inquiry flow, analytics setup, Google Sheets logging, and email alert delivery.",
    stack: [
      "React",
      "Vite",
      "Google Apps Script",
      "Google Sheets",
      "Lead Automation",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/AkshayDuggirala12/ELYON" },
    ],
  },
  {
    title: "2D AI Plan Generator",
    tag: "Own Project",
    description:
      "Built a FastAPI backend and Android app for vastu-aware 2D floor planning, with generated SVG previews, DXF export support, JSON responses, and mobile result rendering through WebView.",
    stack: ["FastAPI", "Android", "SVG", "DXF", "Vastu Planning"],
    links: [
      { label: "Backend Repo", href: "https://github.com/AkshayDuggirala12/A-D-C-app" },
      { label: "Android Repo", href: "https://github.com/AkshayDuggirala12/A-D-C-Android" },
    ],
  },
  {
    title: "Akshay Gym",
    tag: "Own Project",
    description:
      "Created a full gym platform with FastAPI backend, Android app, JWT login, assigned workout and diet plans, weekly progress tracking, and a deployed backend on PythonAnywhere.",
    stack: ["FastAPI", "Jetpack Compose", "JWT", "Diet Plans", "Progress Tracking"],
    links: [
      { label: "Backend Repo", href: "https://github.com/AkshayDuggirala12/H-G" },
      { label: "Android Repo", href: "https://github.com/AkshayDuggirala12/AH-G" },
    ],
  },
  {
    title: "Star Freight",
    tag: "Startup Job Project",
    description:
      "Worked on a production freight management system with FastAPI backend, React web app, and Android application featuring login, freight entry, payables, settlements, mills, agents, reports, and Play Store delivery.",
    stack: ["FastAPI", "React", "Android", "PostgreSQL", "Operations Workflow"],
    links: [
      {
        label: "Android Repo",
        href: "https://github.com/Raja-Business-Consulting-Machines/StartFreight_android",
      },
      {
        label: "Backend Repo",
        href: "https://github.com/Raja-Business-Consulting-Machines/freight_app",
      },
      {
        label: "Web Repo",
        href: "https://github.com/Raja-Business-Consulting-Machines/freight_app_web",
      },
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.ssst.paddybrokerage",
      },
    ],
  },
];

const strengths = [
  "Fast learner with a CSE and DevOps mindset",
  "Full-stack builder across backend, web, and Android",
  "Uses AI tools and prompt engineering to move faster",
  "Built real products with FastAPI, React, and mobile apps",
];

function App() {
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
  });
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
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to track visit");
        }
      })
      .catch(() => null);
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
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(contactForm),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      setContactStatus("Message sent successfully.");
      setContactForm({
        name: "",
        email: "",
        message: "",
      });
    } catch {
      setContactStatus("Could not send message right now.");
    }
  }

  return (
    <div className="page-shell">
      <header className="hero">
        <nav className="topbar">
          <span className="brand">AKSHAY DUGGIRALA</span>
          <a href="#contact" className="nav-link">
            Let&apos;s Connect
          </a>
        </nav>

        <div className="hero-grid">
          <section className="hero-copy">
            <p className="eyebrow">Open to Software Roles</p>
            <h1>
              Full-stack, Android, and AI-assisted apps for real business use.
            </h1>
            <p className="lead">
              I&apos;m a Computer Science and Engineering (DevOps) graduate from
              K L University,2025, and a full-stack developer focused
              on web, Android, and AI-assisted applications for real business
              needs.
            </p>

            <div className="cta-row">
              <a className="primary-btn" href="#projects">
                View Projects
              </a>
              <a className="ghost-btn" href="#vision">
                My Dream Product
              </a>
            </div>
          </section>

          <aside className="hero-panel">
            <div className="stat-card accent">
              <span className="stat-label">Hiring Focus</span>
              <strong>Full-Stack Developer</strong>
              <p>Backend, React, Android, AI tools, and prompt engineering.</p>
            </div>

            <div className="stat-card">
              <span className="stat-label">Current Status</span>
              <strong>Open To Work</strong>
              <p>  hands-on startup project work</p>
            </div>

            <div className="stat-card compact">
              <span className="stat-label">Contact</span>
              <p>2100031105cseh@gmail.com</p>
              <p>+91 9346267529</p>
            </div>
          </aside>
        </div>
      </header>

      <main>
        <section className="section story" id="about">
          <div className="section-heading">
            <p className="eyebrow">My Story</p>
            <h2>From campus to product building</h2>
          </div>
          <div className="story-card">
            <p>
              I finished engineering in 2025 and kept building through real
              product work. My focus is learning fast, shipping useful apps,
              using AI effectively in development, and growing into stronger
              full-stack engineering work.
            </p>
            <div className="strength-list">
              {strengths.map((item) => (
                <div className="strength-chip" key={item}>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-heading">
            <p className="eyebrow">Projects</p>
            <h2>Products I have already built</h2>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <p className="project-tag">{project.tag}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="stack-row">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
                {project.links ? (
                  <div className="project-links">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </section>

        <section className="section vision" id="vision">
          <div className="section-heading">
            <p className="eyebrow">Future Startup Vision</p>
            <h2>
              A civil-tech app for small land owners, vastu planning, and
              builder connection
            </h2>
          </div>
          <div className="vision-layout">
            <div className="vision-card large">
              <img src={visionImage} alt="Civil-tech app concept for land scanning and builder connection" />
              <div className="vision-image-copy">
                <p className="vision-image-tag">Ongoing Product Vision</p>
                <p>
                  Scan land, generate a vastu-aware plan, and connect nearby
                  builders through one product flow.
                </p>
              </div>
            </div>
            <div className="vision-card">
              <span className="vision-number">01</span>
              <h3>Scan the land</h3>
              <p>Capture real measurements and layout from the site.</p>
            </div>
            <div className="vision-card">
              <span className="vision-number">02</span>
              <h3>Generate the plan</h3>
              <p>Create a smarter house plan with vastu-aware guidance.</p>
            </div>
            <div className="vision-card">
              <span className="vision-number">03</span>
              <h3>Connect execution</h3>
              <p>Link users to nearby builders and move the project forward.</p>
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="section-heading">
            <p className="eyebrow">Contact</p>
            <h2>Build with a developer who ships across backend, mobile, and AI</h2>
          </div>
          <div className="contact-card">
            <div className="contact-layout">
              <div className="contact-copy">
                <p>
                  This portfolio is connected to a backend. If you want to talk
                  about hiring, freelance work, or building a product, send a
                  message directly here.
                </p>
                <div className="contact-direct">
                  <a href="mailto:2100031105cseh@gmail.com">2100031105cseh@gmail.com</a>
                  <a href="tel:+919346267529">+91 9346267529</a>
                  <a href="https://wa.me/919346267529" target="_blank" rel="noreferrer">
                    WhatsApp Chat
                  </a>
                </div>
                <p className="contact-note">
                  Verified from your code: FastAPI backends, React frontend,
                  Android apps, and deployed APIs.
                </p>
              </div>

              <form className="contact-form" onSubmit={handleContactSubmit}>
                <input
                  name="name"
                  placeholder="Your name"
                  value={contactForm.name}
                  onChange={handleContactChange}
                  required
                />
                <input
                  name="email"
                  type="email"
                  placeholder="Your email"
                  value={contactForm.email}
                  onChange={handleContactChange}
                  required
                />
                <textarea
                  name="message"
                  placeholder="Tell me about the role or project"
                  value={contactForm.message}
                  onChange={handleContactChange}
                  rows="5"
                  required
                />
                <button className="primary-btn submit-btn" type="submit">
                  Send Message
                </button>
                <p className="form-status">{contactStatus}</p>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
