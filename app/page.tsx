"use client";

import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  Award,
  BookOpen,
  BrainCircuit,
  Check,
  Code2,
  Database,
  ExternalLink,
  Github,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Network,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { FormEvent, useState } from "react";

const profile = {
  name: "Deepthika Thota",
  email: "deepthikathota@gmail.com",
  phone: "+91 7396507216",
  linkedin: "https://linkedin.com/in/deepthika-thota-bb0803376",
  github: "https://github.com/Deepthika10",
  resume: "/Deepthika-Thota-Resume.html",
};

const navigation = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Achievements", "#achievements"],
  ["Contact", "#contact"],
];

const skills = [
  {
    title: "Languages",
    icon: Code2,
    items: ["Python", "Java", "JavaScript", "TypeScript", "C++", "SQL"],
  },
  {
    title: "Frontend",
    icon: Sparkles,
    items: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "Backend & Security",
    icon: ShieldCheck,
    items: ["Node.js", "Express.js", "FastAPI", "REST APIs", "JWT", "RBAC", "OIDC"],
  },
  {
    title: "Databases",
    icon: Database,
    items: ["PostgreSQL", "MySQL", "MongoDB", "Supabase", "pgvector"],
  },
  {
    title: "AI & Machine Learning",
    icon: BrainCircuit,
    items: ["LLM Integration", "RAG", "BGE Embeddings", "PyTorch", "TensorFlow", "XGBoost", "Scikit-learn", "SHAP"],
  },
  {
    title: "Tools & DevOps",
    icon: Network,
    items: ["Git", "GitHub", "Docker", "Docker Compose", "Postman", "Linux", "ZITADEL"],
  },
];

const projects = [
  {
    name: "OkNexus",
    category: "Security assessment & client management",
    description:
      "Contributed to an enterprise platform for managing clients, applications, security assessments, and role-based workflows.",
    icon: ShieldCheck,
    architecture: ["Documents", "RAG retrieval", "Risk insights"],
    technologies: ["Next.js", "TypeScript", "Python", "PostgreSQL", "pgvector"],
    features: [
      "Developed RAG retrieval using BGE-small embeddings and pgvector.",
      "Integrated hybrid vector and full-text search with LLM-assisted risk insights.",
      "Supported authorized data retrieval and secure application workflows.",
    ],
  },
  {
    name: "LifeGuard-AI",
    category: "Disaster management",
    description:
      "A location-aware emergency assistance platform for discovering resources and receiving AI-assisted safety guidance.",
    icon: MapPin,
    architecture: ["Location & maps", "Emergency APIs", "Safety guidance"],
    technologies: ["React", "Node.js", "Express", "MySQL", "Docker", "Geoapify", "Google Maps", "OpenAI", "Firebase Cloud Messaging"],
    features: [
      "Location-aware emergency resource discovery, maps, and route visualization.",
      "JWT authentication, role-based access, and REST API integration.",
      "OpenAI safety guidance, Firebase Cloud Messaging, and Docker Compose.",
    ],
  },
  {
    name: "LocalLit",
    category: "Community book exchange",
    description:
      "A database-driven platform that helps people discover, list, and exchange books within local communities.",
    icon: BookOpen,
    architecture: ["Book listings", "Exchange requests", "Local readers"],
    technologies: ["React", "Node.js", "Express", "MySQL"],
    features: [
      "User authentication, profiles, and book listing management.",
      "Book exchange requests with search and filtering.",
      "REST APIs, CRUD workflows, and responsive frontend components.",
    ],
  },
];

const experience = [
  {
    title: "Software Development Intern",
    organization: "OkNexus",
    context: "Remote · Full-Stack Development",
    dates: "April 2026 – September 2026",
    bullets: [
      "Built full-stack features with Next.js, TypeScript, and Python, including backend APIs, application workflows, and database integrations for an enterprise security platform.",
      "Implemented role-based access control using ZITADEL and OIDC, configuring six user roles with granular permissions and access isolation.",
      "Developed an AI-powered risk management module using RAG, PostgreSQL, pgvector, and 384-dimensional BGE-small embeddings with document chunking and hybrid retrieval.",
      "Worked in Docker-based environments, enforcing server-side authorization and scope-based data filtering.",
    ],
  },
  {
    title: "Undergraduate Research Intern",
    organization: "SRMIST Geotechnical AI Lab",
    context: "Chennai, Tamil Nadu · Machine Learning Research",
    dates: "December 2025 – February 2026",
    bullets: [
      "Developed PyTorch-based Physics-Informed Neural Networks (PINNs) for shear-wave velocity prediction.",
      "Built machine-learning models for liquefaction risk prediction using real-world datasets.",
      "Developed ETL pipelines and XGBoost ensemble models, plus FastAPI services and SHAP explainability.",
      "Evaluated predictions using R², RMSE, and MAE across 188 Noida sites.",
    ],
  },
];

const achievements = [
  {
    title: "3rd Place · SRMIST Quantum Hackathon",
    detail: "QTHACK 2026 · Recognized among 380+ participating teams.",
    icon: Trophy,
  },
  {
    title: "Finalist · Hack&Slay26",
    detail: "2026 cybersecurity hackathon organized by WiCyS SRMIST Chapter.",
    icon: ShieldCheck,
  },
  {
    title: "Finalist · SEISMO Hack 1.0",
    detail: "2025 · Selected among 130+ submissions for an offline BLE and Wi-Fi Direct communication prototype.",
    icon: Award,
  },
];

function FadeIn({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduceMotion ? 0 : 0.5, delay }}
    >
      {children}
    </motion.div>
  );
}

function SocialLinks({ footer = false }: { footer?: boolean }) {
  if (footer) {
    return (
      <div className="footer-links">
        <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={`mailto:${profile.email}`}>Email</a>
      </div>
    );
  }
  return (
    <>
      <a className="icon-link" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
        <Github size={16} aria-hidden="true" />
      </a>
      <a className="icon-link" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
        <ExternalLink size={15} aria-hidden="true" />
      </a>
    </>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="page-shell header-inner">
        <a className="brand" href="#home" aria-label={`${profile.name} home`}>
          <span className="brand-mark">DT</span>
          <span>Deepthika Thota</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(([label, href]) => (
            <a className="nav-link" href={href} key={href}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <SocialLinks />
          <a className="button button-secondary header-resume" href={profile.resume} download>
            Resume <ArrowDown size={13} aria-hidden="true" />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav className="page-shell mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">
          {navigation.map(([label, href]) => (
            <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a href={profile.resume} download onClick={() => setMenuOpen(false)}>Download resume</a>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="page-shell hero" id="home">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.6 }}
      >
        <span className="eyebrow"><span className="availability-dot" /> Computer Science & Engineering · SRMIST</span>
        <h1>Building intelligent systems. <span>Engineering scalable solutions.</span></h1>
        <p className="hero-subtitle">Hi, I&apos;m {profile.name}.</p>
        <p className="hero-copy">
          I&apos;m a Computer Science Engineering student at SRM Institute of Science and Technology with a strong interest in software engineering, full-stack development, backend architecture, and AI-powered applications. I enjoy transforming complex problems into reliable, scalable, and practical technology solutions.
        </p>
        <div className="role-list" aria-label="Areas of focus">
          {["Software Development Engineer", "Full-Stack Developer", "Backend Engineer", "AI/ML Enthusiast"].map((role) => (
            <span className="role-chip" key={role}>{role}</span>
          ))}
        </div>
        <div className="button-row">
          <a className="button button-primary" href="#projects">Explore my projects <ArrowRight size={14} /></a>
          <a className="button button-secondary" href={profile.resume} download>Download resume <ArrowDown size={14} /></a>
        </div>
      </motion.div>

      <motion.div
        className="hero-art"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.7, delay: 0.12 }}
        aria-label="Decorative code editor visualization"
      >
        <div className="hero-glow" />
        <div className="terminal-card">
          <div className="terminal-topbar">
            <span className="terminal-dot" /><span className="terminal-dot" /><span className="terminal-dot" />
            <span className="terminal-title">deepthika / build.ts</span>
          </div>
          <div className="terminal-body" aria-hidden="true">
            <div className="code-line"><span className="line-number">1</span><span><span className="code-purple">const</span> engineer = {"{"}</span></div>
            <div className="code-line"><span className="line-number">2</span><span>  <span className="code-blue">focus</span>: <span className="code-green">&quot;reliable systems&quot;</span>,</span></div>
            <div className="code-line"><span className="line-number">3</span><span>  <span className="code-blue">build</span>: [<span className="code-green">&quot;full-stack&quot;</span>,</span></div>
            <div className="code-line"><span className="line-number">4</span><span>    <span className="code-green">&quot;backend&quot;</span>, <span className="code-green">&quot;applied AI&quot;</span>],</span></div>
            <div className="code-line"><span className="line-number">5</span><span>  <span className="code-blue">principles</span>: [</span></div>
            <div className="code-line"><span className="line-number">6</span><span>    <span className="code-orange">&quot;clarity&quot;</span>, <span className="code-orange">&quot;ownership&quot;</span>,</span></div>
            <div className="code-line"><span className="line-number">7</span><span>    <span className="code-orange">&quot;continuous learning&quot;</span></span></div>
            <div className="code-line"><span className="line-number">8</span><span>  ]</span></div>
            <div className="code-line"><span className="line-number">9</span><span>{"}"}</span></div>
            <div className="terminal-footer">
              <span className="terminal-status"><Check size={12} /> Ready to build</span>
              <span>Chennai, India</span>
            </div>
          </div>
        </div>
        <div className="floating-note"><BrainCircuit size={17} /> Engineering × Intelligent systems</div>
      </motion.div>
    </section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <span className="section-kicker">{eyebrow}</span>
        <h2 className="section-title">{title}</h2>
      </div>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function About() {
  return (
    <section className="section" id="about">
      <div className="page-shell">
        <FadeIn>
          <SectionHeading eyebrow="A little about me" title="Engineering with curiosity and intent." />
          <div className="about-grid">
            <div className="about-copy">
              <p>I&apos;m a Computer Science and Engineering undergraduate at SRM Institute of Science and Technology, passionate about building software systems that combine engineering fundamentals with practical innovation.</p>
              <p>My experience spans full-stack application development, backend engineering, secure authentication systems, AI-powered retrieval applications, and machine learning research.</p>
              <p>I enjoy working across the development lifecycle — from designing database schemas and developing REST APIs to integrating intelligent models, implementing authorization mechanisms, and deploying containerized applications.</p>
              <p>I believe in continuous learning, writing maintainable code, and developing solutions that solve meaningful real-world problems.</p>
            </div>
            <div className="stats-grid" aria-label="Portfolio highlights">
              {[
                ["9.57/10", "Academic CGPA"],
                ["2", "Internship experiences"],
                ["3", "Featured software projects"],
                ["3", "Hackathon finalist / award recognitions"],
              ].map(([value, label]) => (
                <div className="stat-card" key={label}>
                  <span className="stat-value">{value}</span>
                  <span className="stat-label">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="page-shell">
        <FadeIn>
          <SectionHeading
            eyebrow="Technical toolkit"
            title="Tools for building end to end."
            description="A working toolkit across software engineering, application development, data, and applied machine learning."
          />
          <div className="skills-grid">
            {skills.map(({ title, icon: Icon, items }) => (
              <motion.article
                className="skill-card"
                key={title}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.18 }}
              >
                <h3 className="card-heading"><Icon size={16} />{title}</h3>
                <div className="chips">
                  {items.map((item) => <span className="tech-chip" key={item}>{item}</span>)}
                </div>
              </motion.article>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section" id="experience">
      <div className="page-shell">
        <FadeIn>
          <SectionHeading
            eyebrow="Professional experience"
            title="Learning by building."
            description="Hands-on software development and research experience across secure platforms and applied machine learning."
          />
          <div className="timeline">
            {experience.map((role) => (
              <article className="experience-card" key={role.organization}>
                <div className="experience-meta">
                  <div>
                    <h3 className="experience-title">{role.title}</h3>
                    <p className="experience-company">{role.organization} · {role.context}</p>
                  </div>
                  <span className="experience-date">{role.dates}</span>
                </div>
                <ul>{role.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
              </article>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section" id="projects">
      <div className="page-shell">
        <FadeIn>
          <SectionHeading
            eyebrow="Selected work"
            title="Projects built around real problems."
            description="A selection of product and research work spanning secure platforms, emergency response, and community tools."
          />
          <div className="projects-grid">
            {projects.map(({ name, category, description, icon: Icon, architecture, technologies, features }) => (
              <motion.article className="project-card" key={name} whileHover={{ y: -3 }} transition={{ duration: 0.18 }}>
                <div className="project-topline">
                  <span className="project-icon"><Icon size={18} /></span>
                  <span className="project-status">Featured project</span>
                </div>
                <div>
                  <h3 className="project-title">{name}</h3>
                  <span className="section-kicker">{category}</span>
                  <p className="project-summary">{description}</p>
                </div>
                <div className="project-architecture" role="img" aria-label={`${name} conceptual project flow`}>
                  {architecture.map((step) => (
                    <span className="architecture-node" key={step}>
                      {step}
                    </span>
                  )).flatMap((node, index, nodes) =>
                    index < nodes.length - 1
                      ? [node, <ArrowRight className="architecture-arrow" size={12} key={`arrow-${index}`} aria-hidden="true" />]
                      : [node],
                  )}
                </div>
                <div className="chips">
                  {technologies.map((technology) => <span className="tech-chip" key={technology}>{technology}</span>)}
                </div>
                <ul>{features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                <div className="project-footer">
                  <div className="project-links" aria-label={`${name} project links`}>
                    <span>Repository link not provided</span>
                    <span>Live demo not provided</span>
                  </div>
                  <ArrowDownRight size={16} color="#8993a5" aria-hidden="true" />
                </div>
              </motion.article>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section className="section" id="achievements">
      <div className="page-shell">
        <FadeIn>
          <SectionHeading eyebrow="Recognition" title="Milestones along the way." />
          <div className="achievement-grid">
            {achievements.map(({ title, detail, icon: Icon }) => (
              <article className="achievement-card" key={title}>
                <span className="achievement-icon"><Icon size={17} /></span>
                <h3>{title}</h3>
                <p>{detail}</p>
              </article>
            ))}
          </div>
          <div className="certification-row">
            <div className="certification"><Award size={17} /><span>NPTEL Silver Medal</span></div>
            <div className="certification"><ShieldCheck size={17} /><span>CompTIA Security+ (SY0-701) Bootcamp</span></div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section" id="education">
      <div className="page-shell">
        <FadeIn>
          <SectionHeading eyebrow="Education" title="Strong fundamentals. High standards." />
          <article className="education-card">
            <div>
              <h3>SRM Institute of Science and Technology</h3>
              <p className="education-degree">Bachelor of Technology · Computer Science and Engineering</p>
              <p className="education-dates">Chennai · August 2024 – May 2028</p>
            </div>
            <div className="education-details">
              <span className="cgpa-badge">CGPA 9.57 / 10</span>
              <GraduationCap size={19} color="#9bb0ff" aria-hidden="true" />
            </div>
            <div className="coursework">
              <span className="coursework-label">Relevant coursework</span>
              <div className="chips">
                {["Data Structures and Algorithms", "Object-Oriented Programming", "Database Management Systems", "Operating Systems", "Computer Networks", "Software Engineering"].map((course) => (
                  <span className="tech-chip" key={course}>{course}</span>
                ))}
              </div>
            </div>
          </article>
        </FadeIn>
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setStatus("Your message is validated, but delivery is not configured yet. Configure a form endpoint or email service before accepting submissions.");
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="page-shell">
        <FadeIn>
          <SectionHeading eyebrow="Get in touch" title="Let's build something meaningful." />
          <div className="contact-layout">
            <div>
              <p className="contact-intro">I&apos;m always interested in connecting with developers, engineers, recruiters, and people building innovative technology. Feel free to reach out for opportunities, collaborations, or technical discussions.</p>
              <div className="contact-details">
                <a className="contact-detail" href={`mailto:${profile.email}`}><Mail size={16} />{profile.email}</a>
                <a className="contact-detail" href={`tel:${profile.phone.replace(/\s/g, "")}`}><Phone size={16} />{profile.phone}</a>
                <a className="contact-detail" href={profile.linkedin} target="_blank" rel="noreferrer"><ExternalLink size={15} />LinkedIn profile</a>
                <a className="contact-detail" href={profile.github} target="_blank" rel="noreferrer"><Github size={16} />GitHub profile</a>
              </div>
            </div>
            <form className="contact-card" onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="contact-name">Name</label>
                  <input id="contact-name" name="name" autoComplete="name" required maxLength={100} />
                </div>
                <div className="form-field">
                  <label htmlFor="contact-email">Email</label>
                  <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} />
                </div>
                <div className="form-field full">
                  <label htmlFor="contact-subject">Subject</label>
                  <input id="contact-subject" name="subject" required maxLength={150} />
                </div>
                <div className="form-field full">
                  <label htmlFor="contact-message">Message</label>
                  <textarea id="contact-message" name="message" required minLength={10} maxLength={3000} />
                </div>
              </div>
              <div className="form-submit-row">
                <button className="button button-primary" type="submit">Validate message <Send size={14} /></button>
              </div>
              <p className="form-note">The form currently validates your details in this browser but does not send or store them. Connect a backend or email provider to enable delivery.</p>
              {status && <p className="form-status" role="status">{status}</p>}
            </form>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <Education />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="page-shell footer-inner">
          <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
          <span className="footer-credit">Designed &amp; built by Deepthika Thota</span>
          <SocialLinks footer />
        </div>
      </footer>
    </>
  );
}
