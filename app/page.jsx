"use client";

const stackGroups = [
  {
    title: "Frontend Architecture",
    icon: "▣",
    items: [
      ["HTML / CSS", "96%"],
      ["JavaScript", "92%"],
      ["React.js", "90%"],
      ["Responsive UI", "95%"],
    ],
  },
  {
    title: "Backend & API Design",
    icon: "◎",
    items: [
      ["Node.js", "88%"],
      ["Express.js", "86%"],
      ["API Integration", "84%"],
      ["Debugging", "90%"],
    ],
  },
  {
    title: "Database Systems",
    icon: "◫",
    items: [
      ["MongoDB", "86%"],
      ["MySQL", "82%"],
      ["Data Modeling", "78%"],
      ["CRUD Workflows", "88%"],
    ],
  },
  {
    title: "AI-Assisted Workflow",
    icon: "✦",
    items: [
      ["Code Generation", "92%"],
      ["UI/UX Ideation", "88%"],
      ["Content Creation", "86%"],
      ["Performance Optimization", "84%"],
    ],
  },
];

const projects = [
  {
    code: "001",
    type: "Talent Platform Website",
    title: "Talenteno Website",
    description:
      "Created a modern Talenteno website frontend with landing sections, responsive layout, service highlights, candidate/company flow, and premium UI animation.",
    tags: ["Talent Platform", "Website UI", "Responsive"],
  },
  {
    code: "002",
    type: "Admin Panel Frontend",
    title: "Talenteno Admin Panel",
    description:
      "Designed a frontend admin panel view for Talenteno with dashboard cards, user management preview, job/application status blocks, analytics widgets, and clean navigation.",
    tags: ["Admin Panel", "Dashboard", "Frontend UI"],
  },
  {
    code: "003",
    type: "Corporate Website",
    title: "Athena Solutions Website",
    description:
      "Developed the official corporate website, built responsive service pages, improved UI/UX, and optimized mobile performance.",
    tags: ["Responsive UI", "Service Pages", "Performance"],
  },
  {
    code: "004",
    type: "Solar Company Website",
    title: "Bose Enterprises Solar Website",
    description:
      "Built a modern solar energy company website to showcase products and services with clean responsive layouts and improved user experience.",
    tags: ["Solar Website", "Modern UI", "Mobile Ready"],
  },
  {
    code: "005",
    type: "AI Development Workflow",
    title: "AI-Assisted Development",
    description:
      "Used AI-assisted tools for UI/UX design, code generation, debugging, content creation, performance optimization, and scalable app delivery.",
    tags: ["AI Tools", "Debugging", "Scalable Apps"],
  },
];

const services = [
  {
    title: "Talenteno Website Creation",
    icon: "layout",
    description:
      "Creating a premium talent-platform website frontend with clean sections, strong alignment, and animated dark-gold visual styling.",
    tags: ["Talenteno", "Landing UI", "Animation"],
  },
  {
    title: "Admin Panel Frontend",
    icon: "dashboard",
    description:
      "Building dashboard UI screens for admin view, candidate/job tracking, status cards, and frontend management panels.",
    tags: ["Dashboard", "Admin UI", "Frontend"],
  },
  {
    title: "Responsive Website Development",
    icon: "devices",
    description:
      "Building mobile-first websites with HTML, CSS, JavaScript, and React.js.",
    tags: ["React", "CSS", "Mobile UI"],
  },
  {
    title: "Backend API Integration",
    icon: "server",
    description:
      "Connecting frontend components with Node.js and Express.js backend workflows.",
    tags: ["Node.js", "Express", "API"],
  },
  {
    title: "Database Implementation",
    icon: "database",
    description:
      "Creating practical data flows using MongoDB and MySQL for real-world applications.",
    tags: ["MongoDB", "MySQL", "CRUD"],
  },
  {
    title: "AI-Assisted Delivery",
    icon: "spark",
    description:
      "Using AI tools to improve interface planning, coding speed, debugging, and content quality.",
    tags: ["AI", "UI/UX", "Debug"],
  },
];

const education = [
  {
    title: "B.Com Computer Application",
    place: "Pasumpon Muthuramalinga Thevar College, Usilampatti, Madurai",
    year: "2022 - 2025",
    score: "80%",
  },
  {
    title: "HSC",
    place: "Govt. Hr. Sec. School, Vikkiramanglam",
    year: "2021 - 2022",
    score: "82%",
  },
  {
    title: "SSLC",
    place: "Govt. Hr. Sec. School, Vikkiramanglam",
    year: "2019 - 2020",
    score: "63%",
  },
];

const timeline = [
  {
    step: "01",
    title: "Education Base",
    detail:
      "Completed B.Com Computer Application with 80%, building strong computer application fundamentals.",
    milestone: "Degree: B.Com Computer Application",
  },
  {
    step: "02",
    title: "MERN Internship",
    detail:
      "Completed one month MERN-stack development internship at Vinsup Infotech (P) Limited, Madurai.",
    milestone: "Frontend components + backend API integration",
  },
  {
    step: "03",
    title: "Full Stack Work",
    detail:
      "Working at Athena Solutions with responsive web development, frontend/backend work, debugging, deployment, and AI-assisted development.",
    milestone: "Full Stack Developer at Athena Solutions",
  },
  {
    step: "04",
    title: "Talenteno Website",
    detail:
      "Created Talenteno website frontend screens with animated layout, responsive interface, and premium portfolio-ready presentation.",
    milestone: "Talenteno website frontend",
  },
  {
    step: "05",
    title: "Admin Panel Frontend",
    detail:
      "Added a frontend admin panel concept for Talenteno with dashboard, user, job/application, and analytics preview sections.",
    milestone: "Talenteno admin panel view",
  },
  {
    step: "06",
    title: "Project Delivery",
    detail:
      "Delivered portfolio-ready website work including Talenteno, Athena Solutions, Bose Enterprises Solar, and AI-assisted development modules.",
    milestone: "Live project portfolio",
  },
];

const resumeSkills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Node.js",
  "Express.js",
  "MongoDB",
  "MySQL",
  "AI-assisted development",
  "Debugging",
  "Deployment",
  "Responsive design",
];

function SectionLabel({ number, label }) {
  return (
    <p className="section-label">
      <span className="pulse-dot" />
      {number} / {label}
    </p>
  );
}

function SectionHeader({ number, label, title, children }) {
  return (
    <div className="model-head">
      <SectionLabel number={number} label={label} />
      <h2 className="section-title">{title}</h2>
      {children ? <p>{children}</p> : null}
    </div>
  );
}

function ServiceIcon({ name }) {
  const icons = {
    layout: (
      <>
        <rect x="4" y="5" width="16" height="14" rx="2" />
        <path d="M4 10h16M10 10v9" />
      </>
    ),
    dashboard: (
      <>
        <rect x="4" y="4" width="7" height="7" rx="1.5" />
        <rect x="13" y="4" width="7" height="5" rx="1.5" />
        <rect x="4" y="13" width="7" height="7" rx="1.5" />
        <rect x="13" y="11" width="7" height="9" rx="1.5" />
      </>
    ),
    devices: (
      <>
        <rect x="3" y="5" width="14" height="10" rx="2" />
        <rect x="15" y="10" width="6" height="9" rx="1.5" />
        <path d="M8 19h6M11 15v4" />
      </>
    ),
    server: (
      <>
        <rect x="4" y="4" width="16" height="6" rx="2" />
        <rect x="4" y="14" width="16" height="6" rx="2" />
        <path d="M8 7h.01M8 17h.01M12 7h4M12 17h4" />
      </>
    ),
    database: (
      <>
        <ellipse cx="12" cy="6" rx="7" ry="3" />
        <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
        <path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
      </>
    ),
    spark: (
      <>
        <path d="M12 3l1.6 5.2L19 10l-5.4 1.8L12 17l-1.6-5.2L5 10l5.4-1.8L12 3z" />
        <path d="M5 16l.7 2.1L8 19l-2.3.9L5 22l-.7-2.1L2 19l2.3-.9L5 16z" />
        <path d="M18 2l.5 1.6L20 4l-1.5.4L18 6l-.5-1.6L16 4l1.5-.4L18 2z" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className="service-icon"
      fill="none"
      viewBox="0 0 24 24"
    >
      {icons[name]}
    </svg>
  );
}

export default function Home() {
  return (
    <main className="site-shell">
      <div className="loader" aria-hidden="true">
        <div className="loader-orbit">
          <img src="/logo.png" alt="" />
        </div>
        <h2>
          VASAN <span>K</span>
        </h2>
        <p>MERN engineering portfolio</p>
        <div className="loader-progress">
          <i />
          <b>Loading interface</b>
          <small>100%</small>
        </div>
      </div>

      <div className="background">
        <div className="grid-overlay" />
        <div className="dot-matrix" />
        <div className="aurora aurora-one" />
        <div className="aurora aurora-two" />
        <div className="aurora aurora-three" />
        <div className="light-beam beam-one" />
        <div className="light-beam beam-two" />
        <div className="particle-field" />
      </div>

      <header className="nav">
        <a href="#home" className="brand" aria-label="Vasan K home">
          <span className="brand-mark">
            <img src="/logo.png" alt="Vasan logo" />
          </span>
          <span>
            <b>VASAN K</b>
            <small>MERN Developer</small>
          </span>
        </a>
        <nav>
          <a href="#about">Profile</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#process">Process</a>
          <a href="#resume">Resume</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="nav-actions">
          <a href="#resume">Resume Preview</a>
          <a className="hire-pill" href="#contact">Hire Me →</a>
        </div>
      </header>

      <section id="home" className="hero section">
        <div className="hero-copy">
          <a className="theme-pill" href="#resume">
            Portfolio ready for freelance and team work
          </a>
          <p className="intro-kicker">Hi, I&apos;m Vasan K</p>
          <h1>
            Build Scalable
            <span>Web Applications.</span>
          </h1>
          <h2>MERN Stack Developer</h2>
          <p>
            A self-motivated MERN Stack Developer with experience in
            AI-assisted website and software development. Skilled in MongoDB,
            Express.js, React.js, Node.js, modern web technologies, Talenteno
            website UI, admin panel frontend design, debugging, and deployment.
          </p>
          <div className="hero-stats" aria-label="Portfolio highlights">
            <span>
              <b>5+</b>
              Project Modules
            </span>
            <span>
              <b>1 Mo</b>
              MERN Internship
            </span>
            <span>
              <b>80%</b>
              Degree Score
            </span>
          </div>
          <div className="hero-actions">
            <a className="ghost-button" href="/Vasan-Resume.pdf" download>
              Download Resume
            </a>
            <a className="gold-button" href="#projects">
              View My Projects →
            </a>
            <a className="text-link" href="#contact">
              Hire Me ↗
            </a>
          </div>
        </div>

        <div className="hero-visual" aria-label="Vasan K profile summary card">
          <div className="profile-card">
            <div className="profile-ring" aria-hidden="true" />
            <div className="profile-art">
              <div className="portrait">
                <img src="/vasu.png" alt="Vasan K" />
                <i />
              </div>
              <div className="art-grid">
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className="available-pill">Available to hire</div>
            </div>
            <div className="name-strip">
              <div>
                <b>VASAN K</b>
                <small>MERN STACK DEVELOPER</small>
              </div>
              <span>⌁</span>
            </div>
          </div>
          <div className="floating-badge badge-one">
            <b>5+</b>
            <span>Project Modules</span>
          </div>
          <div className="floating-badge badge-two">
            <b>95+</b>
            <span>Responsive Focus</span>
          </div>
        </div>
      </section>

      <section id="about" className="section profile-section">
        <SectionHeader
          number="01"
          label="Biography & Profile"
          title="Core Developer & MERN Practitioner"
        />
        <div className="bio-grid">
          <article className="bio-card bio-identity">
            <div className="bio-photo">
              <img src="/vasan1.png" alt="Vasan K portrait" />
              <small>Madurai mapped</small>
            </div>
            <h3>Vasan K</h3>
            <p>MERN Stack Developer</p>
            <div className="bio-lines">
              <span>Vikkiramanglam, Madurai - 625207</span>
              <span>vasanro44@gmail.com</span>
            </div>
          </article>

          <article className="bio-card bio-vision">
            <SectionLabel number="01" label="Biography & Vision" />
            <h3>Self-motivated developer focused on scalable applications.</h3>
            <p>
              Passionate about building scalable applications, solving
              real-world problems, and continuously learning new technologies.
              Experienced in AI-assisted website and software development with
              frontend, backend, database, debugging, deployment workflows,
              Talenteno website creation, and admin panel frontend views.
            </p>
            <div className="speciality">
              <small>Speciality Focus</small>
              <b>Responsive MERN Web Applications</b>
            </div>
          </article>

          <aside className="bio-side">
            <div className="mini-panel">
              <SectionLabel number="EDU" label="Academics" />
              <p>
                B.Com Computer Application, Pasumpon Muthuramalinga Thevar
                College, 2022 - 2025, 80%. Also completed HSC with 82% and
                SSLC with 63%.
              </p>
            </div>
            <div className="mini-panel">
              <SectionLabel number="STACK" label="Core Stack" />
              <div className="tag-cloud">
                {resumeSkills.slice(0, 10).map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
            <a className="mini-cta" href="#contact">Inquire Bio Desk ↗</a>
          </aside>
        </div>
      </section>

      <section id="skills" className="section">
        <SectionHeader
          number="02"
          label="Engineering Power"
          title="Technical Skill Stack"
        >
          Resume-based skill groups mapped into the same dark premium card
          layout from the reference model.
        </SectionHeader>
        <div className="skill-matrix">
          {stackGroups.map((group) => (
            <article className="skill-panel" key={group.title}>
              <div className="panel-title">
                <span>{group.icon}</span>
                <h3>{group.title}</h3>
              </div>
              {group.items.map(([name, value]) => (
                <div className="meter" key={name}>
                  <div>
                    <b>{name}</b>
                    <small>{value}</small>
                  </div>
                  <i style={{ width: value }} />
                </div>
              ))}
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHeader
          number="03"
          label="Service Vectors"
          title="Specialized Development Areas"
        >
          Services shaped from Vasan&apos;s resume skills and practical project
          experience.
        </SectionHeader>
        <div className="service-grid">
          {services.map((service, index) => (
            <article className="service-card" key={service.title}>
              <div className="service-top">
                <span>
                  <ServiceIcon name={service.icon} />
                </span>
                <small>[0{index + 1}]</small>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="tiny-tags">
                {service.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section stats-band">
        <article>
          <span>▤</span>
          <b>5+</b>
          <small>Portfolio Modules</small>
        </article>
        <article>
          <span>◉</span>
          <b>80%</b>
          <small>Degree Score</small>
        </article>
        <article>
          <span>▱</span>
          <b>82%</b>
          <small>HSC Score</small>
        </article>
        <article>
          <span>✦</span>
          <b>1 Mo</b>
          <small>MERN Internship</small>
        </article>
      </section>

      <section className="section talenteno-section">
        <SectionHeader
          number="04"
          label="Talenteno Build"
          title="Talenteno Website & Admin Panel"
        >
          Frontend portfolio preview for the Talenteno website and admin panel,
          added as requested with Vasan&apos;s MERN and responsive UI skill set.
        </SectionHeader>
        <div className="talenteno-stage">
          <article className="talenteno-site">
            <div className="browser-top">
              <span />
              <span />
              <span />
              <small>talenteno.in</small>
            </div>
            <div className="talenteno-hero">
              <p>Talent Platform</p>
              <h3>Find Talent. Build Teams. Scale Careers.</h3>
              <div className="talenteno-search">
                <span>Search candidates, jobs, skills...</span>
                <b>Explore</b>
              </div>
              <div className="talenteno-cards">
                <span>Candidate Profiles</span>
                <span>Company Hiring</span>
                <span>Skill Matching</span>
              </div>
            </div>
          </article>
          <article className="admin-preview">
            <div className="admin-sidebar">
              <b>Talenteno</b>
              <span>Dashboard</span>
              <span>Users</span>
              <span>Jobs</span>
              <span>Applications</span>
            </div>
            <div className="admin-main">
              <div className="admin-topline">
                <h3>Admin Panel</h3>
                <small>Frontend View</small>
              </div>
              <div className="admin-stats">
                <span><b>128</b>Candidates</span>
                <span><b>42</b>Companies</span>
                <span><b>86%</b>Active Jobs</span>
              </div>
              <div className="admin-table">
                <p><b>Recent Applications</b><small>Live UI Preview</small></p>
                <i />
                <i />
                <i />
              </div>
            </div>
          </article>
        </div>
      </section>

      <section id="projects" className="section case-section">
        <div className="case-head">
          <div>
            <SectionLabel number="05" label="Elite Portfolio" />
            <h2 className="section-title">Case Studies of Resume Work</h2>
          </div>
          <p>
            Real project details from the resume, presented in the same
            showcase style as the screenshot model.
          </p>
        </div>
        <div className="case-list">
          {projects.map((project, index) => (
            <article className={`case-row ${index % 2 ? "case-flip" : ""}`} key={project.title}>
              <div className="browser-frame">
                <div className="browser-top">
                  <span />
                  <span />
                  <span />
                  <small>{project.title.toLowerCase().replaceAll(" ", "-")}.in</small>
                </div>
                <div className="browser-body">
                  <b>{project.title}</b>
                  <p>{project.description}</p>
                  <div>
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="case-copy">
                <SectionLabel number={project.code} label={project.type} />
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tiny-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <a className="ghost-button compact" href="#contact">Discuss Project →</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="process" className="section process-section">
        <SectionHeader
          number="06"
          label="Strategic Timeline"
          title="How Vasan Builds Experience"
        >
          A resume timeline converted into the vertical process layout from the
          screenshot model.
        </SectionHeader>
        <div className="process-line">
          {timeline.map((item, index) => (
            <article className="process-item" key={item.step}>
              <div className="process-copy">
                <em>Step {item.step}</em>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
              <span className="process-dot">{item.step}</span>
              <div className="milestone">
                <small>Milestone Deliverable</small>
                <b>{item.milestone}</b>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section why-section">
        <SectionHeader
          number="07"
          label="Developer Competencies"
          title="Why Teams Can Choose Vasan"
        >
          Resume-backed qualities useful for practical web development work.
        </SectionHeader>
        <div className="why-grid">
          {[
            ["Responsive Development", "Builds mobile-friendly websites and service pages with clean UI/UX."],
            ["Talenteno Website UI", "Creates polished frontend website sections for talent and hiring platform experiences."],
            ["Admin Panel Frontend", "Builds dashboard views with cards, tables, status blocks, and clean navigation."],
            ["Frontend + Backend", "Works across React interfaces and Node/Express backend integration."],
            ["Database Ready", "Understands MongoDB and MySQL workflows for application data."],
            ["AI-Assisted Speed", "Uses AI for UI planning, code generation, debugging, and content creation."],
            ["Deployment Focus", "Experienced with debugging, optimization, and deployment workflows."],
            ["Continuous Learning", "Motivated to solve real-world problems and learn modern technologies."],
          ].map(([title, detail]) => (
            <article className="why-card" key={title}>
              <span>✦</span>
              <h3>{title}</h3>
              <p>{detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHeader
          number="08"
          label="Academics"
          title="Education Record"
        />
        <div className="education-grid">
          {education.map((item) => (
            <article className="education-card" key={item.title}>
              <p>{item.year}</p>
              <h3>{item.title}</h3>
              <small>{item.place}</small>
              <b>{item.score}</b>
            </article>
          ))}
        </div>
      </section>

      <section id="resume" className="section resume-section">
        <SectionHeader
          number="09"
          label="Curriculum Vitae"
          title="Resume Preview"
        >
          Preview Vasan&apos;s work record, academic background, and core
          technologies, or download the PDF copy.
        </SectionHeader>
        <div className="resume-layout">
          <article className="resume-download">
            <span>▤</span>
            <h3>Professional Blueprint</h3>
            <p>
              MERN Stack Developer profile with education, internship, project
              work, tools, languages, and contact details.
            </p>
            <a className="ghost-button" href="/Vasan-Resume.pdf" download>
              Download Resume
            </a>
          </article>
          <article className="resume-sheet">
            <div className="resume-top">
              <div>
                <h3>VASAN K</h3>
                <p>MERN Stack Developer</p>
              </div>
              <div>
                <small>vasanro44@gmail.com</small>
                <small>+91 7395875934</small>
              </div>
            </div>
            <div className="resume-block">
              <SectionLabel number="01" label="Objective" />
              <p>
                Self-motivated MERN Stack Developer skilled in MongoDB,
                Express.js, React.js, Node.js, modern web technologies,
                responsive websites, Talenteno website UI, and admin panel
                frontend creation.
              </p>
            </div>
            <div className="resume-block">
              <SectionLabel number="02" label="Experience" />
              <h4>Full Stack Developer — Athena Solutions</h4>
              <p>
                Responsive web development, AI-assisted development, frontend
                and backend technologies, debugging, and deployment.
              </p>
              <h4>MERN-Stack Development Intern — Vinsup Infotech</h4>
              <p>
                One month practical MERN-stack training with frontend
                components and backend API integration.
              </p>
              <h4>Talenteno Website & Admin Panel — Frontend Portfolio Work</h4>
              <p>
                Created Talenteno website and admin panel frontend previews with
                responsive alignment, dashboard cards, candidate/job interface,
                and animated portfolio presentation.
              </p>
            </div>
            <div className="resume-block">
              <SectionLabel number="03" label="Skills" />
              <div className="tag-cloud">
                {resumeSkills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          </article>
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <SectionHeader
          number="10"
          label="Collaboration Engine"
          title="Let&apos;s Build Something Clean Together"
        />
        <div className="contact-model">
          <div className="contact-stack">
            <a className="contact-card" href="tel:+917395875934">
              <small>Direct Phone Line</small>
              <b>+91 7395875934</b>
            </a>
            <a className="contact-card" href="mailto:vasanro44@gmail.com">
              <small>Official Email Mailbox</small>
              <b>vasanro44@gmail.com</b>
            </a>
            <a
              className="contact-card"
              href="https://www.linkedin.com/in/vasan-k325461291"
              target="_blank"
              rel="noreferrer"
            >
              <small>LinkedIn</small>
              <b>vasan-k325461291</b>
            </a>
          </div>
          <form className="inquiry-form">
            <SectionLabel number="✈" label="Direct Inquiry Desk" />
            <div className="form-grid">
              <label>
                Your Full Name *
                <input placeholder="e.g. Client Name" />
              </label>
              <label>
                Business Email *
                <input placeholder="e.g. name@company.com" />
              </label>
            </div>
            <label>
              Contact Phone Number
              <input placeholder="e.g. +91 7395875934" />
            </label>
            <label>
              Detailed Message *
              <textarea placeholder="Describe your website or app requirement..." />
            </label>
            <button type="button">Send Dispatch Enquiry</button>
          </form>
        </div>
      </section>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Vasan K. All rights reserved.</span>
        <a href="#home">Scroll to Top ↑</a>
      </footer>
    </main>
  );
}
