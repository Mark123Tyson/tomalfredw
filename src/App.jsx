import { useState, useEffect } from "react";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/600-italic.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "./styles/index.css";
import { stats, expertise, timeline, education, countries, community, contacts } from "./data/constants";

const NAV = [
  ["About", "about"], ["Expertise", "expertise"], ["Career", "career"],
  ["Publications", "publications"], ["Education", "education"], ["Contact", "contact"],
];

const ABOUT = [
  "Tom Alfred Wanyakala hails from Bulambuli District, Uganda. His journey from a District Administrative Officer in rural Apac to a published doctoral scholar at the University of Birmingham speaks to a life shaped by a deep belief that good governance is the foundation of any thriving society.",
  "With a PhD in Public Policy from the University of Birmingham (2011) and a Master's in Public Administration and Management from Makerere University, Dr Wanyakala has accumulated expertise spanning district administration, telecommunications policy reform, corporate governance, and academic teaching and research.",
  "He spent more than two decades in Uganda's civil service, rising to become a Senior Administrative Officer and District Executive Secretary. During this period, he played a pivotal role in the restructuring and privatisation of Uganda's telecommunications sector — coordinating policy papers in liaison with multiple ministries and serving as an ex-officio board member on the boards of Uganda Posts and Telecommunications Corporation, Uganda Telecom Limited, and Uganda Post Limited.",
  "Since 2011, he has combined consultancy work with academic teaching at Uganda Christian University, Uganda Management Institute, and now as a full-time Lecturer in Public Policy at the School of Management Sciences. He supervises and examines Master's and PhD candidates, and continues to serve as a governance advisor to institutions including the Institute of Corporate Governance of Uganda.",
  "Beyond the formal, he is a committed community builder — involved in pastoral work, leadership training, counselling, and gospel music.",
];

const PROFILE = [
  ["Nationality", "Ugandan"], ["Based in", "Kampala, Uganda"], ["Institution", "Uganda Management Institute"],
  ["Role", "Lecturer, Public Policy"], ["Email", "tomwanyakala@gmail.com"], ["Languages", "English, Luganda"],
];

const TAGS = ["Public Administration", "Service Delivery", "Uganda", "Governance"];

const REGIONS = ["Africa", "Europe", "North America", "South America"];

const pad = (n) => String(n).padStart(2, "0");

function Head({ n, label, title, intro }) {
  return (
    <header className="sec-head">
      <p className="sec-label"><span>{pad(n)}</span> — {label}</p>
      <h2>{title}</h2>
      {intro && <p className="sec-intro">{intro}</p>}
    </header>
  );
}

function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");
  const flip = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) { /* storage unavailable */ }
    setTheme(next);
  };
  return (
    <button className="theme-toggle" onClick={flip} aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} title={theme === "dark" ? "Light mode" : "Dark mode"}>
      {theme === "dark" ? (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="currentColor" /><g stroke="currentColor" strokeWidth="2" strokeLinecap="round">{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <line key={a} x1="12" y1="2.5" x2="12" y2="4.8" transform={`rotate(${a} 12 12)`} />)}</g></svg>
      ) : (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="currentColor" /></svg>
      )}
    </button>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    const ids = NAV.map(([, id]) => id);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 20);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <nav className={`nav${solid ? " solid" : ""}`}>
      <a href="#home" className="brand">Dr Tom Alfred <em>Wanyakala</em></a>
      <div className="nav-actions">
        <ul className={open ? "open" : ""}>
          {NAV.map(([l, id]) => (
            <li key={id}><a href={`#${id}`} className={active === id ? "active" : undefined} aria-current={active === id ? "true" : undefined} onClick={() => setOpen(false)}>{l}</a></li>
          ))}
        </ul>
        <ThemeToggle />
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section id="home" className="hero">
      <svg className="ripples" viewBox="0 0 1600 760" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
        {[120, 220, 330, 450, 580, 720, 870].map((r, i) => (
          <ellipse key={r} cx="1080" cy="430" rx={r} ry={r * 0.26} fill="none" stroke="currentColor" opacity={0.22 - i * 0.025} />
        ))}
      </svg>
      <div className="wrap hero-grid">
        <div className="hero-text">
          <p className="hero-eyebrow">Public policy · Governance · Leadership</p>
          <h1>Dr Tom Alfred <em>Wanyakala</em></h1>
          <p className="hero-role">Lecturer in Public Policy, Uganda Management Institute</p>
          <p className="hero-lead">
            Four decades in public administration, telecommunications reform, corporate governance and university teaching.
            PhD in Public Policy, University of Birmingham (2011).
          </p>
          <div className="cta">
            <a className="btn" href="#contact">Get in touch</a>
            <a className="btn ghost" href="#career">View career</a>
          </div>
        </div>
        <div className="hero-photo">
          <img src="/profile.jpeg" alt="Dr Tom Alfred Wanyakala" />
        </div>
      </div>
      <div className="wrap stats">
        {stats.map((s) => (
          <div key={s.num} className="stat" data-reveal><strong>{s.num}</strong><span>{s.label}</span></div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="band white">
      <div className="wrap">
        <Head n={1} label="About" title="Governing with purpose, teaching with conviction" />
        <div className="t-prose">
          {ABOUT.map((p, i) => (
            <div key={i}>
              {i === 1 && (
                <blockquote>"Advancing good governance through consultancy and oversight — from central government to the community level."</blockquote>
              )}
              <p>{p}</p>
            </div>
          ))}
        </div>
        <dl className="t-facts">
          {PROFILE.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
        </dl>
      </div>
    </section>
  );
}

function Expertise() {
  return (
    <section id="expertise" className="band paper">
      <div className="wrap">
        <Head n={2} label="Expertise" title="Where knowledge meets practice"
          intro="Four decades of hands-on experience distilled into six core domains, each grounded in both academic theory and real-world application." />
        <ol className="t-exp">
          {expertise.map((e, i) => (
            <li key={e.title}>
              <span className="t-num">{pad(i + 1)}</span>
              <div><h3>{e.title}</h3><p>{e.desc}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Career() {
  return (
    <section id="career" className="band white">
      <div className="wrap">
        <Head n={3} label="Career" title="A life in service"
          intro="Nearly four decades spanning district administration, national telecoms reform, corporate governance and academia." />
        <ol className="t-career">
          {timeline.map((t) => (
            <li key={t.role + t.period}>
              <p className="t-when">{t.period}</p>
              <div>
                <h3>{t.role}</h3>
                <p className="org">{t.org}</p>
                <p className="desc">{t.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Publications() {
  return (
    <section id="publications" className="band mist">
      <div className="wrap">
        <Head n={4} label="Publications" title="Contributing to the discourse"
          intro="From academic monographs to policy papers and conference contributions, shaping how Uganda thinks about public service." />
        <article className="card monograph">
          <p className="pub-meta"><span className="year">2011</span><span className="type">Monograph</span></p>
          <h3>Customer Service in the Public Sector</h3>
          <p className="pub-src">Wanyakala, Tom Alfred · VDM Verlag Dr. Müller, Berlin</p>
          <p>
            A monograph exploring the dynamics of service delivery in public institutions, drawing on extensive research into Uganda's
            public sector. Published in Germany and circulated internationally, this work addresses the complex relationship between
            bureaucracy, accountability, and citizen satisfaction — challenges as relevant today as when first written.
          </p>
          <ul className="tags">{TAGS.map((t) => <li key={t}>{t}</li>)}</ul>
        </article>
        <p className="pub-more">
          In addition to this monograph, Dr Wanyakala has contributed to academic conference papers, government policy newsletters,
          newspaper commentary, and postgraduate research supervision across Uganda and the broader East African region.
        </p>
      </div>
    </section>
  );
}

function GlobalReach() {
  return (
    <section id="reach" className="band white">
      <div className="wrap">
        <Head n={5} label="International exposure" title="A globally informed perspective"
          intro="International conferences and training across Africa, Europe and the Americas, bringing global best practice back to Uganda's governance landscape." />
        <p className="reach-sum" data-reveal><b>{countries.length}</b> countries <span aria-hidden="true">·</span> <b>{REGIONS.length}</b> continents</p>
        <div className="reach-groups">
          {REGIONS.map((r) => {
            const list = countries.filter((c) => c.region === r);
            return (
              <section key={r} className="reach-group" data-reveal>
                <h3>{r} <span>{list.length}</span></h3>
                <ul>
                  {list.map((c) => {
                    const [name, place] = c.name.split(" (");
                    return <li key={c.name}><b>{name}</b>{place && <span>{place.replace(")", "")}</span>}</li>;
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="band paper">
      <div className="wrap">
        <Head n={6} label="Education" title="Academic foundation"
          intro="Formal qualifications spanning law, public administration and public policy, built across three decades." />
        <div className="grid two">
          {education.map((e) => (
            <article key={e.degree} className="card edu">
              <p className="when">{e.year}</p>
              <h3>{e.degree}</h3>
              <p className="inst">{e.inst}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Community() {
  return (
    <section id="community" className="band mist">
      <div className="wrap">
        <Head n={7} label="Community & values" title="The whole person"
          intro="Leadership extends far beyond the lecture hall or boardroom. It lives in community, faith and service." />
        <div className="grid two">
          {community.map((c) => (
            <article key={c.title} className="card com">
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function linkFor(c) {
  if (c.type === "Email") return `mailto:${c.val}`;
  return undefined;
}

function Contact() {
  return (
    <section id="contact" className="band white">
      <div className="wrap">
        <Head n={8} label="Contact" title="Let's connect"
          intro="Whether for consultancy, academic collaboration, speaking engagements or research partnerships, Dr Wanyakala welcomes enquiries from institutions, governments and organisations committed to better governance." />
        <div className="contact-list">
          {contacts.map((c) => {
            const href = linkFor(c);
            const Tag = href ? "a" : "div";
            return (
              <Tag key={c.type} className="contact-item" {...(href ? { href } : {})}>
                <span className="ci-type">{c.type}</span>
                <span className="ci-val">{c.val}</span>
                {c.sub && <span className="ci-sub">{c.sub}</span>}
              </Tag>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 700);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <a href="#home" className={`to-top${show ? " show" : ""}`} aria-label="Back to top" tabIndex={show ? 0 : -1}>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 14l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </a>
  );
}

function useReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const els = document.querySelectorAll(".sec-head, [data-reveal], .card, .t-exp li, .t-career li, .t-facts, .t-prose > div, .contact-item, .pub-more");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight) return;
      el.classList.add("reveal");
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
}

function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <p>© {new Date().getFullYear()} <b>Dr Tom Alfred Wanyakala</b> · Public Policy, Governance &amp; Leadership Consulting · Kampala, Uganda</p>
        <p className="credit">Website by <a href="https://marktyson.vercel.app" target="_blank" rel="noreferrer">Mark Tyson</a></p>
      </div>
    </footer>
  );
}

export default function App() {
  useReveal();
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Career />
        <Publications />
        <GlobalReach />
        <Education />
        <Community />
        <Contact />
      </main>
      <Footer />
      <ToTop />
    </>
  );
}
