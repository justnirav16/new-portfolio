import { useEffect, useRef, useState } from 'react';
import VideoBackground from './components/VideoBackground';
import LaserFlow from './components/LaserFlow';
import SideRays from './components/SideRays';
import ProfileCard from './components/ProfileCard';
import './App.css';

/* ===== Scroll-reveal hook ===== */
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.15 }
    );
    const els = ref.current?.querySelectorAll('.reveal, .stagger-children');
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return ref;
}

/* ===== Sticky Navbar hook ===== */
function useScrolledNav() {
  const ref = useRef(null);
  useEffect(() => {
    const onScroll = () => {
      if (ref.current) {
        ref.current.classList.toggle('scrolled', window.scrollY > 40);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return ref;
}

/* ===== DATA ===== */
const experienceData = [
  {
    role: 'Marketplace Operations Executive',
    duration: '3 Years',
    icon: '📊',
    iconClass: 'purple',
    tasks: [
      'Managed seller accounts across leading online marketplaces.',
      'Created, optimized, and maintained product listings using SEO best practices.',
      'Monitored inventory, pricing, and stock availability.',
      'Processed customer orders and coordinated timely order fulfillment.',
      'Resolved customer queries while maintaining high customer satisfaction.',
      'Analyzed sales performance and prepared reports using Microsoft Excel.',
      'Worked closely with internal teams to improve marketplace performance and operational efficiency.',
    ],
  },
  {
    role: 'Web Designer & AI Frontend Developer',
    duration: '1.5 Years',
    icon: '🎨',
    iconClass: 'blue',
    tasks: [
      'Designed modern, responsive, and user-friendly websites.',
      'Developed and maintained interactive web components using React, Vite, and WebGL.',
      'Leveraged AI-assisted development tools (Cursor, Copilot, Gemini) to build, optimize, and deploy modern interfaces rapidly.',
      'Updated website content, banners, and landing pages.',
      'Improved website layout, navigation, and user experience.',
      'Ensured websites were mobile-friendly and optimized for performance.',
    ],
  },
];

/* ===================================================
   PROJECTS DATA — Add / edit your projects here!
   Fields:
     title       — Project name
     description — Short description (1-2 sentences)
     tags        — Tech stack tags shown as pills
     liveUrl     — URL to live demo  (use '#' to hide button)
     githubUrl   — URL to GitHub repo (use '#' to hide button)
     emoji       — Icon shown on the card
   =================================================== */
const projectsData = [
  {
    title: 'Portfolio Website',
    description: 'A modern monochrome portfolio built with React, Vite, and WebGL — featuring physics-based 3D components, HLS video background, and scroll-reveal animations.',
    tags: ['React', 'Vite', 'WebGL', 'HLS', 'CSS'],
    liveUrl: 'https://your-portfolio-url.vercel.app',
    githubUrl: 'https://github.com/justnirav16/new-portfolio',
    emoji: '🌐',
  },
  {
    title: 'Marketplace Dashboard',
    description: 'An operations dashboard for tracking seller accounts, product listings, inventory levels, and sales analytics across online marketplaces.',
    tags: ['Excel', 'Data Analysis', 'Marketplace Ops'],
    liveUrl: '#',
    githubUrl: '#',
    emoji: '📊',
  },
  {
    title: 'AI Landing Page',
    description: 'A responsive landing page for an AI product — built with AI-assisted tools (Cursor / Gemini) featuring modern glassmorphism design and animated sections.',
    tags: ['HTML', 'CSS', 'JavaScript', 'AI Tools'],
    liveUrl: '#',
    githubUrl: '#',
    emoji: '🤖',
  },
];

const skillGroups = [
  {
    icon: '🛒',
    title: 'Marketplace & Operations',
    tags: [
      { label: 'Marketplace Management', highlight: true },
      { label: 'Product Listing Optimization', highlight: true },
      { label: 'Inventory Management' },
      { label: 'CRM' },
      { label: 'Microsoft Excel' },
      { label: 'Microsoft Word' },
      { label: 'Digital Marketing Fundamentals' },
    ],
  },
  {
    icon: '💻',
    title: 'Web Design & Development',
    tags: [
      { label: 'Website Design', highlight: true },
      { label: 'HTML5', highlight: true },
      { label: 'CSS3', highlight: true },
      { label: 'Basic JavaScript' },
      { label: 'Responsive Design' },
      { label: 'UI/UX Principles' },
    ],
  },
  {
    icon: '🤖',
    title: 'AI & Modern Web',
    tags: [
      { label: 'AI-Powered Development', highlight: true },
      { label: 'Prompt Engineering', highlight: true },
      { label: 'AI API Integration' },
      { label: 'React.js / Vite' },
      { label: 'Three.js / WebGL' },
      { label: 'AI Dev Tools (Gemini/Cursor)' },
    ],
  },
  {
    icon: '🔐',
    title: 'Security & Soft Skills',
    tags: [
      { label: 'Cyber Security Fundamentals' },
      { label: 'Ethical Hacking Fundamentals' },
      { label: 'Communication', highlight: true },
      { label: 'Leadership' },
      { label: 'Problem Solving' },
      { label: 'Team Collaboration' },
      { label: 'Time Management' },
      { label: 'Adaptability' },
      { label: 'Attention to Detail' },
    ],
  },
];

/* ===== COMPONENT ===== */
export default function App() {
  const pageRef = useReveal();
  const navRef = useScrolledNav();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      {/* Video Background */}
      <VideoBackground src="https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8" />

      <div className="app" ref={pageRef}>
        {/* ===== Navbar ===== */}
        <nav className="navbar" ref={navRef} id="navbar">
          <a href="#" className="nav-brand" onClick={closeMenu}>
            <span className="nav-brand-icon">NP</span>
            Nirav Patel
          </a>
          <div className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
            <a href="#about" className="nav-link" onClick={closeMenu}>About</a>
            <a href="#projects" className="nav-link" onClick={closeMenu}>Projects</a>
            <a href="#experience" className="nav-link" onClick={closeMenu}>Experience</a>
            <a href="#skills" className="nav-link" onClick={closeMenu}>Skills</a>
            <a href="#credentials" className="nav-link" onClick={closeMenu}>Credentials</a>
            <a href="#contact" className="nav-cta" id="nav-contact-btn" onClick={closeMenu}>Contact Me</a>
          </div>
          <button
            className={`nav-mobile-toggle ${isMenuOpen ? 'open' : ''}`}
            id="nav-mobile-toggle"
            aria-label="Toggle menu"
            onClick={toggleMenu}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </nav>

        {/* ===== Hero ===== */}
        <section className="hero" id="hero">
          <div className="hero-rays">
            <SideRays
              speed={1.2}
              rayColor1="#ffffff"
              rayColor2="#777777"
              intensity={1.0}
              spread={1.5}
              origin="top-right"
              tilt={10}
              saturation={0.0}
              blend={0.5}
              falloff={1.5}
              opacity={0.3}
            />
          </div>
          <div className="hero-content">
            <div className="hero-grid">
              <div className="hero-left-col">
                <div className="hero-badge">
                  <span className="hero-badge-dot" />
                  Open to Opportunities
                </div>

                <h1 className="hero-title">
                  Nirav Patel<br />
                  <span className="hero-title-gradient">Marketplace Ops & AI Frontend Developer</span>
                  <br />
                  <span className="hero-title-vibe">✦ Vibe Coder</span>
                </h1>

                <p className="hero-subtitle">
                  Dedicated and detail-oriented professional with 3+ years of experience 
                  managing online marketplaces, optimizing product listings, and designing 
                  responsive, AI-powered web applications — and a proud <strong>Vibe Coder</strong> who builds fast, iterates boldly, and ships with style.
                </p>

                <div className="hero-contact-row">
                  <a href="tel:+919327864696" className="hero-contact-item">
                    <span className="hero-contact-icon">📱</span>
                    +91 9327864696
                  </a>
                  <a href="mailto:patelnirav432001@gmail.com" className="hero-contact-item">
                    <span className="hero-contact-icon">✉️</span>
                    patelnirav432001@gmail.com
                  </a>
                  <span className="hero-contact-item">
                    <span className="hero-contact-icon">📍</span>
                    Gujarat, India
                  </span>
                </div>

                <div className="hero-actions">
                  <a href="mailto:patelnirav432001@gmail.com" className="btn btn-primary" id="hero-cta-hire">
                    <span className="btn-icon">✦</span>
                    Hire Me
                  </a>
                  <a href="#experience" className="btn btn-secondary" id="hero-cta-work">
                    <span className="btn-icon">↓</span>
                    View My Work
                  </a>
                </div>

                <div className="hero-stats">
                  <div className="hero-stat">
                    <div className="hero-stat-value">3+</div>
                    <div className="hero-stat-label">Years Experience</div>
                  </div>
                  <div className="hero-stat">
                    <div className="hero-stat-value">2</div>
                    <div className="hero-stat-label">Certifications</div>
                  </div>
                  <div className="hero-stat">
                    <div className="hero-stat-value">15+</div>
                    <div className="hero-stat-label">Technical Skills</div>
                  </div>
                  <div className="hero-stat">
                    <div className="hero-stat-value">3</div>
                    <div className="hero-stat-label">Languages</div>
                  </div>
                </div>
              </div>
              <div className="hero-right-col reveal">
                <ProfileCard
                  name="Nirav Patel"
                  title="Marketplace Ops & AI Frontend Developer"
                  handle="justnirav16"
                  status="Online"
                  contactText="Hire Me"
                  avatarUrl="/avatar.jpg"
                  showUserInfo={true}
                  enableTilt={true}
                  enableMobileTilt={false}
                  onContactClick={() => {
                    window.location.href = "mailto:patelnirav432001@gmail.com";
                  }}
                  behindGlowEnabled
                  innerGradient="linear-gradient(145deg, rgba(15,15,15,0.7) 0%, rgba(30,30,30,0.8) 100%)"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ===== LaserFlow Divider ===== */}
        <div className="laser-divider" id="laser-divider-1">
          <LaserFlow
            color="#FFFFFF"
            horizontalBeamOffset={0.0}
            verticalBeamOffset={-0.15}
            horizontalSizing={0.6}
            verticalSizing={1.8}
            fogIntensity={0.35}
            wispDensity={0.8}
            wispSpeed={12.0}
            wispIntensity={4.0}
            flowSpeed={0.3}
            flowStrength={0.2}
          />
        </div>

        {/* ===== About ===== */}
        <section className="section" id="about">
          <div className="section-inner">
            <div className="section-header reveal">
              <span className="section-label">✦ About Me</span>
              <h2 className="section-title">Professional Summary</h2>
            </div>

            <div className="about-card reveal">
              <p className="about-text">
                Dedicated and detail-oriented Marketplace Operations Executive and AI-Based Frontend Developer 
                with over 3 years of experience in managing online marketplaces, optimizing product 
                listings, handling inventory, and designing responsive, interactive web interfaces. Holds certifications 
                in Cyber Security and Ethical Hacking. 
                Proficient in modern frontend architectures, AI-assisted development workflows, website management, 
                and digital tools. Passionate about delivering high-quality work, improving operational 
                efficiency, and contributing to business growth.
              </p>

              <div className="about-highlights">
                <div className="about-highlight">
                  <div className="about-highlight-icon">🛒</div>
                  <div className="about-highlight-label">Marketplace Ops</div>
                  <div className="about-highlight-sub">Seller & Product Management</div>
                </div>
                <div className="about-highlight">
                  <div className="about-highlight-icon">🌐</div>
                  <div className="about-highlight-label">Web Design</div>
                  <div className="about-highlight-sub">HTML, CSS, JavaScript</div>
                </div>
                <div className="about-highlight">
                  <div className="about-highlight-icon">🔒</div>
                  <div className="about-highlight-label">Cyber Security</div>
                  <div className="about-highlight-sub">Certified Professional</div>
                </div>
                <div className="about-highlight">
                  <div className="about-highlight-icon">📈</div>
                  <div className="about-highlight-label">Analytics</div>
                  <div className="about-highlight-sub">Data-Driven Decisions</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== Projects ===== */}
        <section className="section" id="projects">
          <div className="section-inner">
            <div className="section-header reveal">
              <span className="section-label">✦ Projects</span>
              <h2 className="section-title">My Work</h2>
              <p className="section-description">
                A collection of projects I've built — from marketplace tools to AI-powered web apps.
              </p>
            </div>

            <div className="projects-grid stagger-children">
              {projectsData.map((project, i) => (
                <div className="project-card" key={i} id={`project-${i}`}>
                  <div className="project-card-top">
                    <span className="project-emoji">{project.emoji}</span>
                    <div className="project-links">
                      {project.githubUrl && project.githubUrl !== '#' && (
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="project-link-btn" title="GitHub">
                          ⟨/⟩
                        </a>
                      )}
                      {project.liveUrl && project.liveUrl !== '#' && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="project-link-btn project-link-live" title="Live Demo">
                          ↗
                        </a>
                      )}
                    </div>
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag, j) => (
                      <span className="project-tag" key={j}>{tag}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Experience ===== */}
        <section className="section" id="experience">
          <div className="section-inner">
            <div className="section-header reveal">
              <span className="section-label">✦ Experience</span>
              <h2 className="section-title">Professional Journey</h2>
              <p className="section-description">
                Building expertise across marketplace operations and web design, delivering results that drive business growth.
              </p>
            </div>

            <div className="experience-timeline stagger-children">
              {experienceData.map((exp, i) => (
                <div className="experience-card" key={i} id={`experience-${i}`}>
                  <div className="experience-dot" />
                  <div className="experience-card-inner">
                    <div className="experience-role">
                      <span className={`experience-role-icon ${exp.iconClass}`}>{exp.icon}</span>
                      {exp.role}
                      {exp.duration && (
                        <span className="experience-duration">{exp.duration}</span>
                      )}
                    </div>
                    <div className="experience-meta">Key Responsibilities</div>
                    <div className="experience-tasks">
                      {exp.tasks.map((task, j) => (
                        <div className="experience-task" key={j}>
                          <span className="experience-task-bullet" />
                          <span>{task}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Skills ===== */}
        <section className="section" id="skills">
          <div className="section-inner">
            <div className="section-header reveal">
              <span className="section-label">✦ Skills</span>
              <h2 className="section-title">Technical & Soft Skills</h2>
              <p className="section-description">
                A versatile skill set spanning marketplace management, web technologies, security fundamentals, and interpersonal abilities.
              </p>
            </div>

            <div className="skills-container stagger-children">
              {skillGroups.map((group, i) => (
                <div className="skill-group" key={i} id={`skill-group-${i}`}>
                  <div className="skill-group-header">
                    <div className="skill-group-icon">{group.icon}</div>
                    <h3 className="skill-group-title">{group.title}</h3>
                  </div>
                  <div className="skill-tags">
                    {group.tags.map((tag, j) => (
                      <span
                        className={`skill-tag${tag.highlight ? ' highlight' : ''}`}
                        key={j}
                      >
                        {tag.label}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Credentials: Certifications + Education + Languages ===== */}
        <section className="section" id="credentials">
          <div className="section-inner">
            <div className="section-header reveal">
              <span className="section-label">✦ Credentials</span>
              <h2 className="section-title">Certifications & Languages</h2>
              <p className="section-description">
                Professional certifications and language proficiencies that complement hands-on experience.
              </p>
            </div>

            <div className="certs-edu-grid stagger-children">
              {/* Certifications */}
              <div className="cert-card" id="certifications">
                <div className="cert-edu-icon">🏆</div>
                <h3 className="cert-edu-title">Certifications</h3>
                <div className="cert-list">
                  <div className="cert-item">
                    <span className="cert-item-icon">✓</span>
                    Certification in Cyber Security
                  </div>
                  <div className="cert-item">
                    <span className="cert-item-icon">✓</span>
                    Certification in Ethical Hacking
                  </div>
                </div>
              </div>

              {/* Languages */}
              <div className="edu-card" id="languages">
                <div className="cert-edu-icon">🗣️</div>
                <h3 className="cert-edu-title">Languages</h3>
                <p className="about-text" style={{ fontSize: '0.9rem', marginBottom: '1.5rem', textAlign: 'left' }}>
                  Fluent and conversational in the following languages:
                </p>
                <div className="languages-row">
                  <span className="language-badge">English</span>
                  <span className="language-badge">Hindi</span>
                  <span className="language-badge">Gujarati</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== CTA / Contact with LaserFlow ===== */}
        <div className="cta-laser-wrapper" id="contact">
          <div className="cta-laser-bg">
            <LaserFlow
              color="#FFFFFF"
              horizontalBeamOffset={0.0}
              verticalBeamOffset={0.05}
              horizontalSizing={0.5}
              verticalSizing={2.0}
              fogIntensity={0.5}
              fogScale={0.35}
              wispDensity={1.2}
              wispSpeed={15.0}
              wispIntensity={5.0}
              flowSpeed={0.35}
              flowStrength={0.3}
              mouseTiltStrength={0.015}
            />
          </div>
          <div className="cta-laser-content">
            <div className="cta-laser-card reveal">
              <h2 className="cta-title">Let's Work Together</h2>
              <p className="cta-description">
                Looking for a dedicated professional to manage your marketplace operations or design your next website? Let's connect.
              </p>
              <div className="hero-actions">
                <a href="mailto:patelnirav432001@gmail.com" className="btn btn-primary" id="cta-email-btn">
                  <span className="btn-icon">✉️</span>
                  Send an Email
                </a>
                <a href="tel:+919327864696" className="btn btn-secondary" id="cta-call-btn">
                  <span className="btn-icon">📱</span>
                  Call Me
                </a>
              </div>

              <div className="cta-contact-grid">
                <div className="cta-contact-card">
                  <span className="cta-contact-icon">📧</span>
                  patelnirav432001@gmail.com
                </div>
                <div className="cta-contact-card">
                  <span className="cta-contact-icon">📞</span>
                  +91 9327864696
                </div>
                <div className="cta-contact-card">
                  <span className="cta-contact-icon">📍</span>
                  Gujarat, India
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ===== Footer ===== */}
        <footer className="footer" id="footer">
          <div className="footer-inner">
            <div className="footer-left">
              <span className="footer-brand-text">Nirav Patel</span>
              <span className="footer-sep">•</span>
              <span className="footer-copy">© 2026 All rights reserved.</span>
            </div>
            <div className="footer-links">
              <a href="#about" className="footer-link">About</a>
              <a href="#experience" className="footer-link">Experience</a>
              <a href="#skills" className="footer-link">Skills</a>
              <a href="#contact" className="footer-link">Contact</a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
