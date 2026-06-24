import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import {
  FiArrowRight,
  FiAward,
  FiBriefcase,
  FiCode,
  FiCpu,
  FiDatabase,
  FiDownload,
  FiExternalLink,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
} from "react-icons/fi";
import {
  SiExpress,
  SiGit,
  SiGithub,
  SiJavascript,
  SiLeetcode,
  SiMongodb,
  SiNodedotjs,
  SiOpencv,
  SiOpenjdk,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTypescript,
} from "react-icons/si";
import { config } from "./config";
import MyWorks from "./pages/MyWorks";
import "./App.css";

const featuredProjects = config.projects.slice(0, 6);
const careerHighlights = config.experiences.filter((item) =>
  item.position.toLowerCase().includes("intern")
);
const achievementHighlights = config.experiences.filter((item) =>
  item.position.toLowerCase().includes("winner")
);
const skillGroups = [config.skills.develop, config.skills.design, config.skills.ai];

const skillIconMap: Record<string, JSX.Element> = {
  React: <SiReact />,
  "Node.js": <SiNodedotjs />,
  "Express.js": <SiExpress />,
  MongoDB: <SiMongodb />,
  JavaScript: <SiJavascript />,
  TypeScript: <SiTypescript />,
  Python: <SiPython />,
  Java: <SiOpenjdk />,
  SQL: <FiDatabase />,
  PostgreSQL: <SiPostgresql />,
  DBMS: <FiDatabase />,
  "Machine Learning": <FiCpu />,
  OpenCV: <SiOpencv />,
  Git: <SiGit />,
  GitHub: <SiGithub />,
  DSA: <FiCode />,
};

const PlatformIcon = ({ name }: { name: string }) => {
  if (name === "LinkedIn") return <FiLinkedin />;
  if (name === "GitHub") return <FiGithub />;
  if (name === "LeetCode") return <SiLeetcode />;
  return <FiExternalLink />;
};

const PortfolioHome = () => {
  return (
    <main className="portfolio-shell">
      <nav className="topbar" aria-label="Primary navigation">
        <a href="#home" className="brand-mark">
          SY
        </a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#career">Career</a>
          <a href="#education">Education</a>
          <a href="#projects">Projects</a>
          <a href="#achievements">Achievements</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="nav-resume" href={config.contact.resume} target="_blank" rel="noreferrer">
          Resume
        </a>
      </nav>

      <section className="hero-section section-wrap" id="home">
        <div className="hero-content">
          <p className="eyebrow">{config.developer.title} - {config.social.location}</p>
          <h1>{config.developer.fullName}</h1>
          <p className="hero-copy">{config.developer.description}</p>
          <div className="hero-actions">
            <a href="#projects" className="primary-btn">
              View Projects <FiArrowRight />
            </a>
            <a href={config.contact.resume} className="secondary-btn" target="_blank" rel="noreferrer">
              <FiDownload /> Download CV
            </a>
          </div>
          <div className="hero-stats" aria-label="Professional highlights">
            <div>
              <strong>8.59</strong>
              <span>CGPA</span>
            </div>
            <div>
              <strong>4x</strong>
              <span>Project Wins</span>
            </div>
            <div>
              <strong>{config.dsa.leetcode}</strong>
              <span>LeetCode</span>
            </div>
            <div>
              <strong>{config.dsa.total}</strong>
              <span>DSA Problems</span>
            </div>
          </div>
        </div>

        <div className="hero-visual" aria-label={`${config.developer.fullName} profile`}>
          <div className="profile-frame">
            <img src="/images/profile-formal.jpg" alt={config.developer.fullName} />
          </div>
          <div className="floating-card hero-card-top">
            <FiBriefcase />
            <span>Quantbit Technologies Intern</span>
          </div>
          <div className="floating-card hero-card-bottom">
            <FiAward />
            <span>Hackathon & Project Expo Winner</span>
          </div>
        </div>
      </section>

      <section className="about-section section-wrap" id="about">
        <div className="section-heading">
          <p className="eyebrow">About</p>
          <h2>Building clean software for real business workflows.</h2>
        </div>
        <div className="about-grid">
          <p>{config.about.description}</p>
          <div className="about-panels">
            <div>
              <span>Currently</span>
              <strong>Software Developer Intern</strong>
              <p>MERN stack, APIs, database design, architecture, AIML, agents, and workflow automation.</p>
            </div>
            <div>
              <span>Education</span>
              <strong>B.Tech CSE</strong>
              <p>8.59 CGPA at KIT's College of Engineering, Kolhapur.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="skills-section section-wrap" id="capabilities">
        <div className="section-heading">
          <p className="eyebrow">Capabilities</p>
          <h2>Software engineering, MERN stack, and Machine Learning.</h2>
        </div>
        <div className="skills-grid">
          {skillGroups.map((skill) => (
            <article className="skill-card" key={skill.title}>
              <span>{skill.title}</span>
              <h3>{skill.description}</h3>
              <p>{skill.details}</p>
              <div className="chip-row">
                {skill.tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="career-section section-wrap" id="career">
        <div className="section-heading">
          <p className="eyebrow">Career</p>
          <h2>Professional experience building real-world software.</h2>
        </div>
        <div className="timeline">
          {careerHighlights.map((item) => (
            <article className="timeline-item" key={`${item.position}-${item.period}`}>
              <div className="timeline-date">{item.period}</div>
              <div className="timeline-card">
                <h3>{item.position}</h3>
                <p className="timeline-company">{item.company} - {item.location}</p>
                <p>{item.description}</p>
                <div className="chip-row">
                  {item.technologies.slice(0, 5).map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="education-section section-wrap" id="education">
        <div className="section-heading">
          <p className="eyebrow">Education</p>
          <h2>Strong academics with core computer science depth.</h2>
        </div>
        <div className="education-grid">
          {config.education.map((item) => (
            <article className="education-card" key={item.degree}>
              <div className="education-meta">
                <span>{item.period}</span>
                <strong>{item.result}</strong>
              </div>
              <div>
                <h3>{item.degree}</h3>
                <p className="timeline-company">{item.institute}</p>
                <p>{item.details}</p>
                <div className="chip-row">
                  {item.subjects.map((subject) => (
                    <span key={subject}>{subject}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="platform-panel">
          <div>
            <p className="eyebrow">Coding profile</p>
            <h3>{config.dsa.leetcode} LeetCode problems and {config.dsa.total} DSA problems across platforms.</h3>
          </div>
          <div className="platform-actions">
            {config.platforms.map((platform) => (
              <a href={platform.url} target="_blank" rel="noreferrer" key={platform.name}>
                <PlatformIcon name={platform.name} />
                {platform.name} <span>@{platform.handle}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="projects-section section-wrap" id="projects">
        <div className="section-heading section-heading-row">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2>Projects that show product thinking and execution.</h2>
          </div>
          <Link to="/myworks" className="text-link">
            All works <FiArrowRight />
          </Link>
        </div>
        <div className="project-grid">
          {featuredProjects.map((project, index) => (
            <article className="project-card" key={project.id}>
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className="project-body">
                <p>{project.category}</p>
                <h3>{project.title}</h3>
                <span>{project.description}</span>
                <div className="project-tech">{project.technologies}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="tech-orbit-section section-wrap" id="tech-stack">
        <div className="section-heading">
          <p className="eyebrow">Skills</p>
          <h2>Tools and fundamentals I use to ship complete products.</h2>
        </div>
        <div className="tech-orbit">
          {config.skillLogos.map((skill, index) => (
            <div className="tech-bubble" key={skill} style={{ "--i": index } as React.CSSProperties}>
              {skillIconMap[skill] ?? <FiCode />}
              <span>{skill}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="certification-section section-wrap" id="certifications">
        <div className="section-heading">
          <p className="eyebrow">Certifications</p>
          <h2>NPTEL certifications in core computer science.</h2>
        </div>
        <div className="cert-grid">
          {config.certifications.map((certificate) => (
            <article className="cert-card" key={certificate.title}>
              <span>{certificate.issuer}</span>
              <h3>{certificate.title}</h3>
              <a href={certificate.file} target="_blank" rel="noreferrer">
                View Certificate <FiExternalLink />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="experience-section section-wrap" id="achievements">
        <div className="section-heading">
          <p className="eyebrow">Achievements</p>
          <h2>Achievements</h2>
        </div>
        <div className="timeline">
          {achievementHighlights.map((item) => (
            <article className="timeline-item" key={`${item.position}-${item.period}`}>
              <div className="timeline-date">{item.period}</div>
              <div className="timeline-card">
                <h3>{item.position}</h3>
                <p className="timeline-company">{item.company} - {item.location}</p>
                <p>{item.description}</p>
                <div className="chip-row">
                  {item.technologies.slice(0, 5).map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <div className="contact-card">
          <div className="contact-copy">
            <p className="eyebrow">Contact</p>
            <h2>Let's build something recruiters remember.</h2>
            <p>
              Send a message from the form and it will be delivered to my email address.
              You can also reach me directly through the links below.
            </p>
            <div className="contact-list">
              <a href={`mailto:${config.contact.email}`}><FiMail /> {config.contact.email}</a>
              <a href={`tel:${config.contact.phone.replace(/\s/g, "")}`}><FiPhone /> {config.contact.phone}</a>
              <span><FiMapPin /> {config.social.location}</span>
            </div>
            <div className="social-row">
              <a href={config.contact.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
              <a href={config.contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
              <a href={config.contact.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode"><SiLeetcode /></a>
            </div>
          </div>

          <form
            className="contact-form"
            action={`https://formsubmit.co/${config.contact.email}`}
            method="POST"
          >
            <input type="hidden" name="_subject" value="New portfolio message for Sourabh Yelpale" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_captcha" value="false" />
            <label>
              Name
              <input name="name" type="text" placeholder="Your name" required />
            </label>
            <label>
              Email
              <input name="email" type="email" placeholder="you@example.com" required />
            </label>
            <label>
              Message
              <textarea name="message" placeholder="Tell me about the role, project, or opportunity..." rows={5} required />
            </label>
            <button type="submit">
              Send Message <FiSend />
            </button>
          </form>
        </div>
      </section>
    </main>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PortfolioHome />} />
        <Route path="/myworks" element={<MyWorks />} />
      </Routes>
      <Analytics />
      <SpeedInsights />
    </BrowserRouter>
  );
};

export default App;
