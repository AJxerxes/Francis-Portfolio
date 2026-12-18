import Image from "next/image"
import {
  ArrowDownRight, ArrowUpRight, BrainCircuit, CheckCircle2, Database,
  Github, Linkedin, Mail, MapPin, ShieldCheck, Sparkles, Workflow, GraduationCap
} from "lucide-react"

const projects = [
  {
    number: "01",
    name: "Market Lens",
    type: "Personal investment research platform",
    summary: "A local research dashboard that brings fragmented public-market signals into one daily workflow—from SEC filings and insider activity to fund holdings, lobbying records and news.",
    role: "Product owner · Requirements · QA · Release",
    stack: ["Python", "Streamlit", "PostgreSQL", "APScheduler", "SEC EDGAR XBRL", "Claude Haiku"],
    metrics: ["7 dashboard tabs", "21-ticker watchlist", "12+ scheduled jobs", "~30K lobbying registrations ingested"],
    decisions: ["Replaced fragile debt-text parsing with structured SEC XBRL facts, choosing accuracy over broader but unreliable coverage.", "Reworked news ingestion around free-tier limits by batching requests, preserving headroom without adding vendor cost.", "Added scheduler misfire handling after diagnosing silent refresh failures caused by PC sleep."],
    outcome: "A working, single-user research product that refreshes daily. Coverage, freshness and reliability—not adoption or revenue—are the current measures of success.",
    status: "Live · Personal tool",
    accent: "from-cyan-100 via-sky-50 to-white",
  },
  {
    number: "02",
    name: "YinYang",
    type: "Interest-led social community concept",
    summary: "A social product concept designed around shared interests and relevant communities rather than endless feeds. The project evolved from an earlier concept after platform, privacy and positioning risks surfaced during prototyping.",
    role: "Founder · Product strategy · UX direction",
    stack: ["Product discovery", "AI-assisted prototyping", "Figma", "OpenAI Moderation API", "API integrations"],
    metrics: ["~18 API integrations in prototype", "Working prototype", "Product pivot before launch"],
    decisions: ["Reframed onboarding around interests rather than explicit identity labels to reduce positioning and platform-review risk.", "Included moderation, reporting and blocking in the prototype rather than treating safety as a post-launch feature.", "Created a sanitized code package and file-level audit before sharing work with a prospective technical partner."],
    outcome: "A working prototype and a clearer, more privacy-conscious product direction. It has not launched; user adoption and market demand remain to be validated.",
    status: "Prototype · Not launched",
    accent: "from-violet-100 via-fuchsia-50 to-white",
  },
]

const capabilities = [
  { icon: Workflow, title: "Product leadership", text: "Problem framing, discovery, requirements, roadmaps, prioritization and measurable outcomes." },
  { icon: Database, title: "Data & systems", text: "Data workflows, APIs, SQL, PostgreSQL, structured data and operational reliability." },
  { icon: BrainCircuit, title: "AI-enabled products", text: "AI-assisted prototyping, applied LLM workflows, moderation and human-led verification." },
  { icon: ShieldCheck, title: "Execution & quality", text: "Acceptance criteria, QA, risk management, trade-offs and release discipline." },
]

const experience = [
  { role: "Product Manager", org: "Dev Launchers", date: "Feb 2025 – Present", detail: "Product and operational work involving program workflows, integrations and process improvement." },
  { role: "Student Systems Administrator", org: "University of Houston", date: "Sep 2023 – Dec 2024", detail: "Systems and workflow support during graduate study." },
  { role: "Associate Product Manager", org: "Nexus Solutions", date: "Jun 2022 – May 2023", detail: "Product and workflow initiatives across onboarding, KPI tracking and partnerships." },
  { role: "Strategic Project Manager", org: "The Ibeto Group", date: "Oct 2017 – Jun 2022", detail: "Project coordination and operational improvement across business initiatives." },
]

export default function Home() {
  return (
    <main>
      <section id="home" className="hero-shell">
        <div className="hero-grid page-wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> PRODUCT · DATA · AI</div>
            <p className="hero-kicker">Hello, I’m Francis.</p>
            <h1>I turn complex problems into <em>useful products.</em></h1>
            <p className="hero-role">Technical Product Manager <span>—</span> AI &amp; Data Products</p>
            <p className="hero-intro">I work at the intersection of product thinking and technical execution—shaping ideas, translating ambiguity into requirements, and building data-informed solutions that solve real problems.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">Explore my work <ArrowUpRight size={16}/></a>
              <a className="button button-light" href="mailto:emekanigbogu@proton.me">Get in touch <Mail size={16}/></a>
            </div>
            <div className="hero-links">
              <a href="https://www.linkedin.com/in/francis-anigbogu" target="_blank" rel="noreferrer"><Linkedin size={15}/> LinkedIn</a>
              <a href="https://github.com/AJxerxes" target="_blank" rel="noreferrer"><Github size={15}/> GitHub</a>
              <span><MapPin size={15}/> Austin, Texas</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="portrait-frame">
              <Image src="/images/francis-hero.jpg" alt="Francis Anigbogu" fill priority sizes="(max-width: 800px) 80vw, 420px" className="portrait-image" />
              <div className="portrait-caption"><span>PRODUCT THINKER</span><span>TECHNICAL BUILDER</span></div>
            </div>
            <div className="floating-note"><Sparkles size={16}/><span>Curiosity, clarity<br/>and execution.</span></div>
            <div className="hero-index">01 / 04</div>
          </div>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={17}/></a>
      </section>

      <section id="about" className="section section-paper">
        <div className="page-wrap">
          <div className="section-heading"><p className="eyebrow">01 — THE THROUGHLINE</p><h2>Product judgment.<br/><em>Technical fluency.</em></h2></div>
          <div className="about-layout">
            <div className="about-copy"><p className="lead">I enjoy taking complicated, fragmented problems and making them easier to understand, act on and improve.</p><p>My work spans product management, systems, data workflows and AI-enabled prototypes. I’m comfortable moving from the “why” and “who” to requirements, technical trade-offs, testing and iteration.</p><p>I hold an M.S. in Engineering Management from the University of Houston and am continuing my studies at Westcliff University. I’m especially interested in products where data quality, responsible AI and reliable execution matter.</p></div>
            <div className="capability-grid">{capabilities.map((item) => { const Icon = item.icon; return <article className="capability" key={item.title}><div className="capability-icon"><Icon size={20}/></div><h3>{item.title}</h3><p>{item.text}</p></article> })}</div>
          </div>
        </div>
      </section>

      <section id="work" className="section work-section">
        <div className="page-wrap">
          <div className="section-topline"><div><p className="eyebrow">02 — SELECTED WORK</p><h2>Things I’ve <em>made happen.</em></h2></div><p className="section-aside">A closer look at the problems, decisions and trade-offs behind the work—not just the finished screens.</p></div>
          <div className="project-list">{projects.map((project) => <article className="project-card" key={project.number}>
            <div className={`project-art ${project.accent}`}><div className="project-art-top"><span>{project.number} / CASE STUDY</span><span>{project.status}</span></div>{project.number === "01" ? <div className="market-mock"><div className="mock-bar"><b>MARKET LENS</b><span>DAILY BRIEF · WATCHLIST</span></div><div className="mock-score"><small>CONVERGENCE SIGNAL</small><strong>78<span>/100</span></strong><div className="mock-line"><i/></div></div><div className="mock-columns"><div><small>INSIDER ACTIVITY</small><b>+12.8%</b><span>Signal strength</span></div><div><small>FUND POSITIONS</small><b>564</b><span>Positions tracked</span></div><div><small>NEWS SENTIMENT</small><b>Positive</b><span>Across watchlist</span></div></div></div> : <div className="yinyang-mock"><div className="yinyang-orbit orbit-one"/><div className="yinyang-orbit orbit-two"/><div className="yinyang-core">Y<span>Y</span></div><p>FIND YOUR<br/>PEOPLE.</p><small>COMMUNITY THROUGH SHARED INTERESTS</small></div>}</div>
            <div className="project-content"><div className="project-meta"><span>{project.type}</span><span>{project.role}</span></div><h3>{project.name}</h3><p className="project-summary">{project.summary}</p><div className="metric-row">{project.metrics.map((metric) => <span key={metric}>{metric}</span>)}</div><div className="project-detail-grid"><div><h4>Selected decisions</h4><ul>{project.decisions.map((decision) => <li key={decision}>{decision}</li>)}</ul></div><div className="project-outcome"><h4>Outcome &amp; status</h4><p>{project.outcome}</p></div></div><div className="stack-row">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div></div>
          </article>)}</div>
          <p className="honesty-note"><CheckCircle2 size={16}/> Metrics describe the current personal projects and prototype status. No external adoption, revenue or launch claims are implied.</p>
        </div>
      </section>

      <section id="experience" className="section section-ink">
        <div className="page-wrap experience-layout"><div><p className="eyebrow eyebrow-light">03 — EXPERIENCE &amp; EDUCATION</p><h2>Grounded in<br/><em>real-world work.</em></h2><p className="experience-intro">A selection of roles and learning experiences that inform how I approach products, systems and teams.</p><div className="education-block"><div className="education-icon"><GraduationCap size={21}/></div><div><span className="mini-label">EDUCATION</span><h3>Doctoral studies</h3><p>Westcliff University · In progress</p><div className="education-rule"/><h3>M.S. Engineering Management</h3><p>University of Houston · 2024</p><div className="education-rule"/><h3>B.S. Medical Radiography</h3><p>University of Nigeria, Nsukka · 2017</p></div></div></div>
          <div className="timeline">{experience.map((item, index) => <article className="timeline-item" key={item.org}><div className="timeline-marker">0{index + 1}</div><div><div className="timeline-date">{item.date}</div><h3>{item.role}</h3><p className="timeline-org">{item.org}</p><p className="timeline-detail">{item.detail}</p></div></article>)}</div></div>
      </section>

      <section id="approach" className="section section-paper approach-section"><div className="page-wrap"><p className="eyebrow">04 — HOW I WORK</p><div className="approach-heading"><h2>Build with intent.<br/><em>Verify the details.</em></h2><p>AI can accelerate the work. Clear requirements, sound judgment and independent verification are what make the result dependable.</p></div><div className="approach-steps"><div><span>01</span><h3>Frame the problem</h3><p>Understand the user, the constraint and the outcome worth pursuing.</p></div><div><span>02</span><h3>Make the trade-offs</h3><p>Prioritize deliberately and choose a solution that can be delivered and maintained.</p></div><div><span>03</span><h3>Test what matters</h3><p>Use acceptance criteria, real data and direct checks—not assumptions about what worked.</p></div></div></div></section>

      <section id="contact" className="contact-section"><div className="page-wrap contact-inner"><div><p className="eyebrow eyebrow-light">LET’S CONNECT</p><h2>Have a thoughtful<br/><em>problem to solve?</em></h2><p className="contact-copy">I’m interested in conversations about technical product management, AI and data products, and opportunities to build useful technology.</p></div><div className="contact-actions"><a className="button button-white" href="mailto:emekanigbogu@proton.me">Start a conversation <ArrowUpRight size={17}/></a><a href="https://www.linkedin.com/in/francis-anigbogu" target="_blank" rel="noreferrer"><Linkedin size={17}/> Connect on LinkedIn</a><a href="https://github.com/AJxerxes" target="_blank" rel="noreferrer"><Github size={17}/> Explore GitHub</a><a href="mailto:emekanigbogu@proton.me"><Mail size={17}/> emekanigbogu@proton.me</a></div></div><footer className="page-wrap footer"><span>© {new Date().getFullYear()} Francis Anigbogu</span><span>PRODUCT · DATA · AI</span><a href="#home">Back to top ↑</a></footer></section>
    </main>
  )
}
