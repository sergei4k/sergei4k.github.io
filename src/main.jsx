import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const baseUrl = import.meta.env.BASE_URL;

const links = [
  ["ABOUT", "index.html#about"],
  ["WORK", "index.html#work"],
  ["RESUME", "index.html#resume"],
  ["CONTACT", "index.html#contact"],
];

function Navigation() {
  return <nav className="site-nav" aria-label="Primary navigation">
    <a className="brand" href="#top">SERGEI IVANOV</a>
    <div className="nav-links">
      {links.map(([label, href]) => <a href={href} key={label}>{label}</a>)}
    </div>
  </nav>;
}

function HomePage() {
  return <div className="site-shell">
    <Navigation />
    <main className="home-main">
      <div className="home-grid">
        <section className="panel hero" id="top">
          <img className="hero-img" src={`${baseUrl}assets/pencil-mountain-hero.png`} alt="Dithered mountain range" />
          <div className="hero-content">
            <p className="hero-kicker">Hello there, I'm</p>
            <h1 className="hero-title">Sergei</h1>
          </div>
          <p className="hero-loc">ALMATY → NEW YORK</p>
        </section>

        <section className="panel panel-pad about" id="about">
          <h2 className="section-heading">About.</h2>
          <p className="body-text">Currently, I'm a senior at Stony Brook University studying Technology Systems Management. I enjoy building mobile apps, end-to-end systems and thoughtful digital products, with a focus on clear interfaces and useful automation. Find out more about my work below</p>
        </section>

        <section className="panel panel-pad work" id="work">
          <div>
            <p className="eyebrow">SELECTED WORK</p>
            <h2 className="section-heading" style={{ marginTop: "0.35rem" }}>Software projects</h2>
          </div>
          <div className="work-list">
            <Project name="StrikeFeed App" description="- Mobile app focused on connecting fishing enthusiasts.
- Features public catch map, social feed, and weather forecasting
- Published on App Store and Play Store" tags="REACT NATIVE | EXPO | POCKETBASE" />
            <Project name="New Candidate Hiring Automation @ Azumi Staff" description={<>- Agentic automation built on n8n to chat with new candidates while collecting resumes, videos, and compliance documents.<br />- Supported by Gemini AI and hosted on Ubuntu</>} tags="AGENTIC ENGINEERING" />
          </div>
        </section>

        <section className="panel panel-pad lists" id="hobbies">
          <div className="lists-grid">
            <div>
              <h2 className="section-heading">Hobbies</h2>
              <ul className="list-items">
                <li>Fishing</li>
                <li>Sailing - competed at the collegiate level</li>
                <li>Photography</li>
              </ul>
            </div>
            <div>
              <h2 className="section-heading">Interests</h2>
              <ul className="list-items">
                <li>Neuroscience</li>
                <li>Learning philosophy, currently reading Rousseau - The Social Contract</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="panel panel-pad footer-panel" id="resume">
          <div>
            <p className="section-heading muted">Resume</p>
            <a className="resume-btn" href={`${baseUrl}resume.pdf`} target="_blank" rel="noreferrer">VIEW RESUME ↗</a>
          </div>
          <div id="contact">
            <p className="section-heading muted">Contacts</p>
            <div className="contacts">
              <a href="mailto:sergei.ivanov@stonybrook.edu">School email</a>
              <a href="mailto:serg.ivnv05@gmail.com">Personal email</a>
              <a href="https://github.com/sergei4k" target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/sergeivanov123/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </div>
          </div>
        </section>
      </div>
    </main>
  </div>;
}

function Project({ name, description, tags }) {
  return <article className="project">
    <div>
      <h3 className="project-name">{name}</h3>
      <p className="project-desc">{description}</p>
    </div>
    <p className="project-tags">{tags}</p>
  </article>;
}

createRoot(document.getElementById("root")).render(<StrictMode><HomePage /></StrictMode>);
