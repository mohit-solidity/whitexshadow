
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight, ArrowRight, Send, Mail, Menu,
  Users, MessageCircle, TrendingUp, ShieldCheck,
  Globe, X
} from 'lucide-react';
import './styles.css';

const projects = [
  {
    name: 'Kikabet',
    category: 'Casino',
    description: 'Community management and engagement for a crypto casino project.',
    details: 'Community moderation, member assistance, engagement activities and daily community operations.',
  },
  {
    name: 'Rakebit',
    category: 'Casino',
    description: 'Helping manage and grow an active crypto casino community.',
    details: 'Discord management, community engagement, announcements, member support and planning community activities.',
  },
  {
    name: 'WNWR',
    category: 'Web3',
    description: 'Community management and support for a Web3 project.',
    details: 'Community moderation, onboarding, communication and maintaining a healthy community environment.',
  },
  {
    name: 'Paperclip',
    category: 'Web3',
    description: 'Supporting project communication and community engagement.',
    details: 'Member support, community communication and engagement initiatives.',
  },
];

const skills = [
  {
    icon: Users,
    title: 'Community Management',
    description: 'Building and maintaining active, healthy and engaging communities.',
  },
  {
    icon: MessageCircle,
    title: 'Discord & Telegram',
    description: 'Server management, moderation, onboarding and member support.',
  },
  {
    icon: TrendingUp,
    title: 'Engagement & Growth',
    description: 'Community activities, campaigns and strategies to increase participation.',
  },
  {
    icon: ShieldCheck,
    title: 'Moderation & Security',
    description: 'Managing spam, handling conflicts and maintaining safe communities.',
  },
  {
    icon: Globe,
    title: 'Web3 Ecosystems',
    description: 'Understanding crypto communities, blockchain projects and Web3 culture.',
  },
  {
    icon: Send,
    title: 'Communication',
    description: 'Announcements, updates, community coordination and user assistance.',
  },
];

const tickerItems = [
  'KIKABET', 'RAKEBIT', 'WNWR', 'PAPERCLIP',
  'COMMUNITY MANAGEMENT', 'WEB3', 'BLOCKCHAIN'
];

function App() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    project: '',
    budget: '',
    details: '',
  });

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `New project inquiry from ${form.name}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\n` +
      `Email: ${form.email}\n` +
      `Project: ${form.project}\n` +
      `Budget: ${form.budget}\n\n` +
      `Project details:\n${form.details}`
    );

    // Replace with your receiving email address.
    window.location.href =
      `mailto:YOUR_EMAIL@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="website" id="home">

      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="logo">
          white<span>x</span>shadow
          <i>.</i>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {['About', 'Projects', 'Skills', 'Contact'].map(item => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}

          <a
            href="#contact"
            className="nav-hire"
            onClick={() => setMenuOpen(false)}
          >
            Hire Me <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>

        {/* HERO */}
        <section className="hero">

          <div className="hero-glow glow-one" />
          <div className="hero-glow glow-two" />

          <div className="hero-content">

            <div className="availability reveal">
              <span className="status-dot" />
              Available for new opportunities
            </div>

            <p className="hero-overline reveal">
              WEB3 COMMUNITY MANAGER
            </p>

            <h1 className="hero-title reveal">
              Building.
              <br />
              Managing.
              <br />
              <span>Growing Communities.</span>
            </h1>

            <p className="hero-description reveal">
              I'm <strong>whitexshadow</strong>, a Web3 Community
              Manager focused on building active communities,
              creating meaningful engagement and helping
              blockchain projects grow.
            </p>

            <div className="hero-buttons reveal">
              <a href="#projects" className="button-primary">
                Explore my work <ArrowRight size={17} />
              </a>

              <a href="#contact" className="button-secondary">
                Let's connect <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="hero-tags reveal">
              <span>Discord</span>
              <span>Telegram</span>
              <span>Community Growth</span>
              <span>Web3</span>
            </div>

          </div>

          <div className="hero-bottom">
            <span>01 — 05</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>

        </section>

        {/* MOVING TICKER */}
        <div className="ticker">
          <div className="ticker-track">
            {[...tickerItems, ...tickerItems].map((item, i) => (
              <span key={i}>
                {item}
                <b>✳</b>
              </span>
            ))}
          </div>
        </div>

        {/* ABOUT */}
        <section className="section about" id="about">

          <div className="section-heading reveal">
            <span className="section-number">01 / ABOUT</span>
            <h2>
              Community is the
              <br />
              <span>foundation of Web3.</span>
            </h2>
          </div>

          <div className="about-content reveal">

            <div className="about-intro">
              <p className="large-text">
                A successful project needs more than a good product.
                It needs people who believe in it, participate in it
                and grow alongside it.
              </p>
            </div>

            <div className="about-details">
              <p>
                I'm whitexshadow. I work with Web3 and crypto
                communities, helping projects maintain a strong
                community presence through moderation, communication,
                engagement and member support.
              </p>

              <p>
                From managing Discord and Telegram communities
                to coordinating activities and assisting users,
                my focus is creating an organized and welcoming
                environment where communities can grow.
              </p>

              <a href="#contact" className="underlined-link">
                Work with me <ArrowUpRight size={15} />
              </a>
            </div>

          </div>

          <div className="about-features reveal">
            <div>
              <span>01</span>
              <h3>Community first</h3>
              <p>Building relationships and creating a positive member experience.</p>
            </div>

            <div>
              <span>02</span>
              <h3>Active engagement</h3>
              <p>Keeping conversations meaningful and communities involved.</p>
            </div>

            <div>
              <span>03</span>
              <h3>Reliable support</h3>
              <p>Helping members and maintaining clear communication.</p>
            </div>
          </div>

        </section>

        {/* PROJECTS */}
        <section className="section projects" id="projects">

          <div className="section-heading reveal">
            <span className="section-number">02 / EXPERIENCE</span>
            <h2>
              Selected <span>projects.</span>
            </h2>
            <p>
              A look at some of the communities I've been involved with.
            </p>
          </div>

          <div className="filters reveal">
            {['All', 'Casino', 'Web3'].map(filter => (
              <button
                key={filter}
                className={activeFilter === filter ? 'filter active' : 'filter'}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="project-grid">
            {filteredProjects.map((project, index) => (
              <article className="project-card reveal" key={project.name}>

                <div className="project-top">
                  <span>0{index + 1}</span>
                  <span className="project-category">
                    {project.category}
                  </span>
                </div>

                <h3>{project.name}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-divider" />

                <p className="impact-label">MY CONTRIBUTION</p>

                <p className="project-details">
                  {project.details}
                </p>

                <a href="#contact" className="project-link">
                  Discuss a project <ArrowUpRight size={15} />
                </a>

              </article>
            ))}
          </div>

          <p className="more-projects reveal">
            And many more communities and projects.
          </p>

        </section>

        {/* SKILLS */}
        <section className="section skills" id="skills">

          <div className="section-heading reveal">
            <span className="section-number">03 / EXPERTISE</span>
            <h2>
              What I <span>bring to the table.</span>
            </h2>
            <p>
              The skills and experience I bring to every community.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill, index) => {
              const Icon = skill.icon;

              return (
                <div className="skill-card reveal" key={skill.title}>
                  <div className="skill-top">
                    <Icon size={22} />
                    <span>0{index + 1}</span>
                  </div>

                  <h3>{skill.title}</h3>
                  <p>{skill.description}</p>
                </div>
              );
            })}
          </div>

        </section>

        {/* CONTACT FORM */}
        <section className="section contact" id="contact">

          <div className="section-heading reveal">
            <span className="section-number">04 / CONTACT</span>
            <h2>
              Have a project?
              <br />
              <span>Let's talk.</span>
            </h2>
            <p>
              Tell me about your project, your goals and what
              you're looking to build.
            </p>
          </div>

          <div className="contact-layout">

            <div className="contact-info reveal">

              <h3>Let's build something meaningful.</h3>

              <p>
                Whether you need someone to manage your Discord,
                grow your Telegram community, handle moderation
                or build an engagement strategy, I'd love to
                hear about your project.
              </p>

              <div className="contact-methods">

                <a href="https://t.me/YOUR_TELEGRAM" target="_blank" rel="noreferrer">
                  <Send size={19} />
                  <span>
                    <small>TELEGRAM</small>
                    Contact on Telegram
                  </span>
                  <ArrowUpRight size={16} />
                </a>

                <a href="https://x.com/YOUR_X_HANDLE" target="_blank" rel="noreferrer">
                  <span className="x-symbol">𝕏</span>
                  <span>
                    <small>FOLLOW / CONNECT</small>
                    Find me on X
                  </span>
                  <ArrowUpRight size={16} />
                </a>

              </div>

            </div>

            <form className="contact-form reveal" onSubmit={handleSubmit}>

              <h3>Project inquiry</h3>
              <p>Fill in the details below and tell me what you have in mind.</p>

              <div className="form-row">

                <div className="form-group">
                  <label htmlFor="name">Your name *</label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Enter your name"
                    value={form.name}
                    onChange={e => setForm({...form, name: e.target.value})}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email address *</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={e => setForm({...form, email: e.target.value})}
                    required
                  />
                </div>

              </div>

              <div className="form-row">

                <div className="form-group">
                  <label htmlFor="project">Project name / website *</label>
                  <input
                    id="project"
                    type="text"
                    placeholder="Your project name or URL"
                    value={form.project}
                    onChange={e => setForm({...form, project: e.target.value})}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="budget">Estimated budget</label>
                  <select
                    id="budget"
                    value={form.budget}
                    onChange={e => setForm({...form, budget: e.target.value})}
                  >
                    <option value="">Select budget</option>
                    <option value="Under $500">Under $500</option>
                    <option value="$500 - $1,000">$500 - $1,000</option>
                    <option value="$1,000 - $3,000">$1,000 - $3,000</option>
                    <option value="$3,000+">$3,000+</option>
                    <option value="Let's discuss">Let's discuss</option>
                  </select>
                </div>

              </div>

              <div className="form-group">
                <label htmlFor="details">
                  Tell me about your project *
                </label>

                <textarea
                  id="details"
                  rows="7"
                  placeholder="What does your project do? What kind of community do you have? What are your current challenges? What services are you looking for? What are your goals and expectations? Share as much detail as possible..."
                  value={form.details}
                  onChange={e => setForm({...form, details: e.target.value})}
                  required
                  minLength={30}
                />
              </div>

              <button type="submit" className="submit-button">
                Send project inquiry <ArrowUpRight size={17} />
              </button>

              <p className="form-note">
                Your information will only be used to respond to your inquiry.
              </p>

            </form>

          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          whitex<span>x</span>shadow<i>.</i>
        </a>

        <p>Web3 Community Manager</p>

        <a href="#home">Back to top ↑</a>

        <small>© {new Date().getFullYear()} whitexshadow</small>
      </footer>

    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
