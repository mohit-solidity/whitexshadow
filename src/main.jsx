
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  Twitter,
  Send,
  Mail,
  Menu,
  X,
  Sparkles,
} from "lucide-react";
import "./styles.css";

// YOUR PROFILE IMAGE
const PROFILE_IMAGE_URL =
  "https://pbs.twimg.com/profile_images/2102219100173070336/C3XO6nY2_400x400.jpg";

// PROJECTS
const projects = [
  {
    name: "Kikabet",
    category: "Casino",
    role: "Community Management",
    description:
      "Community management and engagement for a crypto gaming ecosystem. Focused on community growth, user interaction, and creating an active environment.",
    image:
      "https://pbs.twimg.com/profile_images/2034390856224968704/itAp5rhv_400x400.jpg",
    x: "https://x.com/Kikabetcom",
  },
  {
    name: "Rakebit",
    category: "Casino",
    role: "Discord Management",
    description:
      "Managing a crypto casino community through Discord engagement, member support, activities, and consistent communication.",
    image:
      "https://pbs.twimg.com/profile_images/2127647153921081344/SDAkeqAS_400x400.jpg",
    x: "https://x.com/rakebitcom",
  },
  {
    name: "WNNR",
    category: "Web3",
    role: "Community Growth",
    description:
      "Community engagement and ecosystem support, helping members stay informed and connected through consistent communication and interaction.",
    image:
      "https://pbs.twimg.com/profile_images/2026962021304918017/f8AZbJRU_400x400.jpg",
    x: "https://x.com/wnnr_com",
  },
  {
    name: "Paperclip",
    category: "Web3",
    role: "Community Engagement",
    description:
      "Supporting a Web3 project through community interaction, onboarding, communication, and engagement activities.",
    image:
      "https://pbs.twimg.com/profile_images/2018122932783136768/7cG_9uKS_400x400.png",
    x: "https://x.com/PlayPaperclip",
  },
  {
    name: "ELUX",
    category: "Casino",
    role: "Community Manager",
    description:"Managing and growing the ELUX community through player engagement, community support, onboarding, promotional campaigns, and fostering an active and welcoming environment.",
    image:
      "https://pbs.twimg.com/profile_images/2127814976425566208/5hCFoNUo_400x400.jpg",
    x: "https://x.com/eluxcases",
  },
  {
    name: "GEMBLR",
    category: "Casino",
    role: "Community Manager",
    description: "Leading community management at ELUX by driving player engagement, handling community support, welcoming new members, and coordinating promotional activities to build an active and engaged community.",
    image:
      "https://pbs.twimg.com/profile_images/2115177684879785984/qTRUhfNd.jpg",
    x: "https://x.com/gemblr",
  },
];

const skills = [
  "Discord Management",
  "Community Growth",
  "Community Moderation",
  "X Engagement",
  "Web3 Onboarding",
  "Event Management",
  "Community Strategy",
  "Project Communication",
];

function App() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);

  const [form, setForm] = useState({
    email: "",
    project: "",
    details: "",
  });

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        );

  // Scroll reveal animation
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) =>
        element.classList.add("visible")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [activeFilter]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const recipient = "hacker9w@gmail.com";

    const subject = encodeURIComponent(
      `New project inquiry: ${form.project}`
    );

    const body = encodeURIComponent(
      `Email: ${form.email}

Project: ${form.project}

Project details:
${form.details}`
    );

    window.location.href =
      `mailto:${recipient}?subject=${subject}&body=${body}`;
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          <img
              src={"https://pbs.twimg.com/profile_images/2102219100173070336/C3XO6nY2_400x400.jpg"}
              alt="whitexshadow"
              className="logo-mark logo-profile"
          />
          <span>whitexshadow</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#skills" onClick={closeMenu}>Expertise</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>

          <a
            href="#contact"
            className="nav-cta"
            onClick={closeMenu}
          >
            Let's Talk <ArrowUpRight size={16} />
          </a>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero section-container" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot"></span>
              Available for new opportunities
            </div>

            <p className="eyebrow">WEB3 COMMUNITY MANAGER</p>

            <h1>
              Building
              <br />
              <span className="gradient-text">communities.</span>
              <br />
              Growing
              <br />
              <span className="gradient-text">ecosystems.</span>
            </h1>

            <p className="hero-description">
              I help Web3 and crypto projects build active communities,
              strengthen engagement, and create meaningful connections
              between projects and their users.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-btn">
                Explore my work <ArrowUpRight size={18} />
              </a>

              <a href="#contact" className="secondary-btn">
                Contact me
              </a>
            </div>

            <div className="hero-socials">
              <a
                href="https://x.com/whitexshadow123"
                target="_blank"
                rel="noreferrer"
                aria-label="X profile"
              >
                <Twitter size={18} />
              </a>

              <a
                href="https://t.me/Whitexshadow1"
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram"
              >
                <Send size={18} />
              </a>

              <a
                href="mailto:hacker9w@gmail.com"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* PROFILE IMAGE */}
          <div className="hero-visual">
            <div className="profile-glow"></div>
            <div className="profile-orbit orbit-one"></div>
            <div className="profile-orbit orbit-two"></div>

            <div className="profile-image-wrapper">
              <img
                src={PROFILE_IMAGE_URL}
                alt="Profile"
                className="profile-image"
              />
            </div>

            <div className="profile-caption">
              <span className="status-dot"></span>
              <div>
                <strong>Web3 Community Manager</strong>
                <small>Building communities that matter</small>
              </div>
            </div>
          </div>
        </section>

        {/* TICKER */}
        <div className="ticker">
          <div className="ticker-track">
            {[1, 2].map((item) => (
              <div className="ticker-content" key={item}>
                <span>WEB3 COMMUNITIES</span>
                <i>✳</i>
                <span>COMMUNITY GROWTH</span>
                <i>✳</i>
                <span>DISCORD MANAGEMENT</span>
                <i>✳</i>
                <span>CRYPTO ECOSYSTEMS</span>
                <i>✳</i>
                <span>COMMUNITY ENGAGEMENT</span>
                <i>✳</i>
              </div>
            ))}
          </div>
        </div>

        {/* ABOUT */}
        <section className="section-container about-section" id="about">
          <div className="section-heading reveal">
            <p className="eyebrow">01 / ABOUT ME</p>
            <h2>
              More than just
              <br />
              <span className="gradient-text">moderation.</span>
            </h2>
          </div>

          <div className="about-content reveal">
            <p>
              I'm a Web3 community manager focused on helping crypto
              projects build communities that are active, informed,
              and connected.
            </p>

            <p>
              From Discord moderation and member onboarding to X
              engagement and community activities, I work on the
              human side of Web3 — helping projects create a better
              experience for their users.
            </p>

            <p>
              My approach is simple: consistent communication,
              meaningful engagement, and a community that feels
              involved rather than just present.
            </p>
          </div>
        </section>

        {/* PROJECTS */}
        <section
          className="section-container projects-section"
          id="projects"
        >
          <div className="section-heading reveal">
            <p className="eyebrow">02 / SELECTED WORK</p>
            <h2>
              Projects I've
              <br />
              <span className="gradient-text">worked with.</span>
            </h2>
            <p className="section-description">
              A look at some of the communities and ecosystems I've
              contributed to.
            </p>
          </div>

          <div className="project-filters reveal">
            {["All", "Casino", "Web3"].map((filter) => (
              <button
                key={filter}
                className={
                  activeFilter === filter ? "filter active" : "filter"
                }
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project, index) => (
              <article
                className="project-card reveal"
                key={project.name}
              >
                <a
                  href={project.x}
                  target="_blank"
                  rel="noreferrer"
                  className="project-image"
                  aria-label={`Visit ${project.name} on X`}
                >
                  <div className="project-image-bg"></div>

                  <img
                    src={project.image}
                    alt={`${project.name} logo`}
                    loading="lazy"
                  />

                  <span className="project-number">
                    0{index + 1}
                  </span>

                  <span className="image-open">
                    <ArrowUpRight size={20} />
                  </span>
                </a>

                <div className="project-info">
                  <div className="project-meta">
                    <span>{project.category}</span>
                    <span>{project.role}</span>
                  </div>

                  <h3>{project.name}</h3>

                  <p>{project.description}</p>

                  <a
                    href={project.x}
                    className="project-link"
                    target="_blank"
                    rel="noreferrer"
                  >
                    View project on X
                    <ArrowUpRight size={17} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* AND MANY MORE */}
          <div className="more-projects reveal">
            <div className="more-icon">
              <Sparkles size={25} />
            </div>

            <div className="more-content">
              <span className="eyebrow">AND THE WORK CONTINUES</span>
              <h3>
                And many <span className="gradient-text">more.</span>
              </h3>
              <p>
                These are just some of the projects I've contributed
                to. There is more community work, collaboration,
                and experience beyond what's showcased here.
              </p>
            </div>

            <a href="#contact" className="more-link">
              Let's work together
              <ArrowUpRight size={18} />
            </a>
          </div>
        </section>

        {/* EXPERTISE */}
        <section
          className="section-container skills-section"
          id="skills"
        >
          <div className="section-heading reveal">
            <p className="eyebrow">03 / WHAT I DO</p>
            <h2>
              Core <span className="gradient-text">expertise.</span>
            </h2>
            <p className="section-description">
              The skills I bring to a Web3 team.
            </p>
          </div>

          <div className="skills-grid reveal">
            {skills.map((skill, index) => (
              <div className="skill-card" key={skill}>
                <span>0{index + 1}</span>
                <h3>{skill}</h3>
                <ArrowUpRight size={18} />
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section
          className="section-container contact-section"
          id="contact"
        >
          <div className="contact-left reveal">
            <p className="eyebrow">04 / GET IN TOUCH</p>

            <h2>
              Have a project?
              <br />
              <span className="gradient-text">Let's build.</span>
            </h2>

            <p className="contact-description">
              Looking for someone to manage, grow, and strengthen
              your Web3 community? Tell me about your project.
            </p>

            <div className="contact-links">
              <a
                href="https://t.me/Whitexshadow1"
                target="_blank"
                rel="noreferrer"
              >
                <Send size={18} />
                Telegram
                <ArrowUpRight size={16} />
              </a>

              <a
                href="https://x.com/whitexshadow123"
                target="_blank"
                rel="noreferrer"
              >
                <Twitter size={18} />
                X / Twitter
                <ArrowUpRight size={16} />
              </a>

              <a href="mailto:hacker9w@gmail.com">
                <Mail size={18} />
                Email
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          {/* CONTACT FORM */}
          <form
            className="contact-form reveal"
            onSubmit={handleSubmit}
          >
            <div className="form-heading">
              <span className="eyebrow">START A CONVERSATION</span>
              <h3>Tell me about your project</h3>
              <p>
                Share your project details and what you're looking
                to achieve.
              </p>
            </div>

            <div className="form-group">
              <label htmlFor="email">Your email address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="project">Project name / website</label>
              <input
                id="project"
                name="project"
                type="text"
                placeholder="Your project name or website"
                value={form.project}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="details">
                Tell me about your project
              </label>

              <textarea
                id="details"
                name="details"
                placeholder="What does your project do? What kind of community management or growth support are you looking for? What are your goals and expectations?"
                rows="7"
                value={form.details}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="primary-btn submit-btn">
              Send project inquiry
              <ArrowUpRight size={18} />
            </button>

            <p className="form-note">
              Your email app will open with your inquiry prepared.
            </p>
          </form>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          <img
            src={"https://pbs.twimg.com/profile_images/2102219100173070336/C3XO6nY2_400x400.jpg"}
            alt="whitexshadow"
            className="logo-mark logo-profile"
          />
          <span>whitexshadow</span>
        </a>

        <p>Building communities. Growing ecosystems.</p>

        <a href="#home" className="back-to-top">
          Back to top <ArrowUpRight size={16} />
        </a>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} whitexshadow</span>
          <span>Built for Web3.</span>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
