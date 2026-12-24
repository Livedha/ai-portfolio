import { useEffect, useRef, useState } from 'react';
import {
  HashRouter,
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Skills', to: '/skills' },
  { label: 'Projects', to: '/projects' },
  { label: 'Education', to: '/education' },
  { label: 'Experience', to: '/experience' },
];

const pageTitles = {
  '/': 'Home',
  '/about': 'About',
  '/skills': 'Skills',
  '/projects': 'Projects',
  '/education': 'Education',
  '/experience': 'Experience',
  '/contact': 'Contact',
};

const directoryCards = [
  {
    number: '01',
    title: 'About',
    description: 'The person behind the pixels.',
    to: '/about',
  },
  {
    number: '02',
    title: 'Skills',
    description: 'Tools I use to bring ideas to life.',
    to: '/skills',
  },
  {
    number: '03',
    title: 'Projects',
    description: 'A few things I have made.',
    to: '/projects',
  },
  {
    number: '04',
    title: 'Education',
    description: 'What I am learning along the way.',
    to: '/education',
  },
  {
    number: '05',
    title: 'Experience',
    description: 'My first steps into frontend development.',
    to: '/experience',
  },
  {
    number: '06',
    title: 'Contact',
    description: 'Find me around the web.',
    to: '/contact',
  },
];

const skills = [
  {
    name: 'HTML',
    group: 'STRUCTURE',
    description: 'Markup and page structure',
  },
  {
    name: 'CSS',
    group: 'STYLING',
    description: 'Responsive styling and layouts',
  },
  {
    name: 'JavaScript',
    group: 'PROGRAMMING',
    description: 'Logic and interactivity',
  },
  {
    name: 'React',
    group: 'FRONTEND',
    description: 'Components, props and state',
  },
  {
    name: 'Tailwind CSS',
    group: 'STYLING',
    description: 'Utility-first styling',
  },
  {
    name: 'Git & GitHub',
    group: 'TOOLS',
    description: 'Version control and hosting',
  },
];

const projects = [
  {
    number: '01',
    name: 'Personal Portfolio',
    type: 'REACT · CSS · JAVASCRIPT',
    category: 'React',
    description: 'A responsive portfolio showcasing my skills and projects.',
    technologies: ['React', 'CSS', 'JavaScript'],
    href: 'https://github.com/Livedha/personal-portfolio',
    className: 'project-card--peach',
    mark: '01',
  },
  {
    number: '02',
    name: 'E-commerce Website',
    type: 'FRONTEND · JAVASCRIPT',
    category: 'Frontend',
    description: 'An online shopping interface with product cards and filters.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    className: 'project-card--blue',
    mark: '02',
  },
  {
    number: '03',
    name: 'Smart Plant Care',
    type: 'IOT · PYTHON · SENSORS',
    category: 'IoT',
    description: 'A smart system concept for monitoring plant health.',
    technologies: ['IoT', 'Python', 'Sensors'],
    className: 'project-card--green',
    mark: '03',
  },
];

const experience = [
  {
    title: 'React Developer Intern',
    description:
      'Building responsive websites and learning modern frontend technologies.',
  },
];

const education = [
  {
    title: 'Electronics and Communication Engineering',
    description: 'Exploring frontend development alongside my studies.',
  },
];

function ArrowIcon({ diagonal = false }) {
  return (
    <span aria-hidden="true" className="arrow-icon">
      {diagonal ? '↗' : '→'}
    </span>
  );
}

function useReveal() {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element || !('IntersectionObserver' in window)) {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return {
    ref,
    className: `reveal${isVisible ? ' reveal--visible' : ''}`,
  };
}

function Reveal({ as: Element = 'div', className = '', children, ...props }) {
  const reveal = useReveal();

  return (
    <Element
      className={`${reveal.className}${className ? ` ${className}` : ''}`}
      ref={reveal.ref}
      {...props}
    >
      {children}
    </Element>
  );
}

function SectionHeading({ id, eyebrow, title, description, level = 'h1' }) {
  const Heading = level;
  const reveal = useReveal();

  return (
    <div className={`section-heading ${reveal.className}`} ref={reveal.ref}>
      <p className="eyebrow">{eyebrow}</p>
      <Heading id={id}>{title}</Heading>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function HeroRoomScene() {
  return (
    <svg
      aria-hidden="true"
      className="hero-room-scene"
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 560 320"
    >
      <rect x="76" y="12" width="410" height="270" rx="18" fill="#f9dff0" />
      <rect x="94" y="28" width="374" height="226" rx="9" fill="#dbe4fa" />
      <path d="M95 175c62-39 99-21 145 0s106 21 146-5 63-24 82-8v92H95Z" fill="#f5d9ec" />
      <path d="M95 205c71-28 123 10 183-1s113-31 190-5v55H95Z" fill="#fcecf5" />
      <path d="M277 29v224M95 141h373" stroke="#fff9fc" strokeWidth="9" />
      <path d="M80 20c-10 45-9 138 2 219l20-10V34Zm403 0c11 45 10 138-1 219l-21-10V34Z" fill="#e9a9ce" opacity=".8" />
      <path d="M34 263h492v15H34z" fill="#bd8cb2" />
      <path d="M52 277h456l-20 14H72Z" fill="#e9bfd9" />
      <path d="M51 248c-6-38-4-61 8-83m0 43c-20-18-28-28-32-42m29 64c19-20 30-28 48-31" fill="none" stroke="#718a5e" strokeLinecap="round" strokeWidth="5" />
      <ellipse cx="22" cy="158" fill="#91ab78" rx="19" ry="8" transform="rotate(-35 22 158)" />
      <ellipse cx="42" cy="181" fill="#abc28d" rx="18" ry="8" transform="rotate(32 42 181)" />
      <ellipse cx="99" cy="205" fill="#8ca96f" rx="19" ry="8" transform="rotate(-26 99 205)" />
      <path d="M513 48c-23 42-14 80-4 110m2-62c18-21 29-34 40-38m-41 77c-20-18-29-24-41-27m39 74c20-17 33-21 47-22" fill="none" stroke="#68875a" strokeLinecap="round" strokeWidth="5" />
      <ellipse cx="550" cy="57" fill="#87a96d" rx="18" ry="9" transform="rotate(-31 550 57)" />
      <ellipse cx="467" cy="108" fill="#a8bd87" rx="20" ry="9" transform="rotate(28 467 108)" />
      <ellipse cx="550" cy="174" fill="#9bb77e" rx="21" ry="9" transform="rotate(-25 550 174)" />
      <path d="m45 77 5 13 13 5-13 5-5 13-5-13-13-5 13-5Zm472 129 4 10 10 4-10 4-4 10-4-10-10-4 10-4Z" fill="#fffdf8" />
      <circle cx="139" cy="69" r="4" fill="#fffdf8" />
      <circle cx="431" cy="74" r="5" fill="#fffdf8" />
    </svg>
  );
}

function HomePage() {
  return (
    <div className="home-page">
      <section aria-labelledby="hero-title" className="hero page-width">
        <div className="hero-copy">
          <p className="eyebrow hero-label">
            <span className="availability-dot" />
            LIVEDHA SHRI <span className="eyebrow-divider">/</span>
            <span className="hero-role">REACT DEVELOPER INTERN</span>
          </p>
          <h1 id="hero-title">
            Curiosity,
            <br />
            meet <span>creation.</span>
          </h1>
          <p className="hero-description">
            I enjoy building responsive websites and learning modern frontend
            technologies. I turn ideas into simple, useful digital experiences.
          </p>
          <div className="hero-actions">
            <Link className="button button--dark" to="/projects">
              Explore my projects <ArrowIcon />
            </Link>
            <Link className="button button--outline" to="/contact">
              Contact me <ArrowIcon />
            </Link>
          </div>
        </div>
        <div
          aria-label="An animated creative coding illustration"
          className="hero-art"
          role="img"
        >
          <HeroRoomScene />
          <span className="art-index">
            CREATIVE CODE <span> / 001</span>
          </span>
          <div aria-hidden="true" className="art-orbit art-orbit--one" />
          <div aria-hidden="true" className="art-orbit art-orbit--two" />
          <div aria-hidden="true" className="art-orbit art-orbit--three" />
          <svg
            aria-hidden="true"
            className="developer-girl"
            viewBox="0 0 260 290"
          >
            <ellipse cx="130" cy="271" fill="#6d5277" opacity=".13" rx="100" ry="12" />
            <path
              d="M69 254c2-59 24-91 62-91s65 31 68 91H69Z"
              fill="#d89bbb"
            />
            <path
              d="M83 90c-9-44 12-73 49-73 42 0 62 32 48 78l-8 52H88l-5-57Z"
              fill="#69516f"
            />
            <path
              d="M98 123v29c0 12 14 21 32 21s32-9 32-21v-29H98Z"
              fill="#edb99f"
            />
            <ellipse cx="130" cy="91" fill="#f5cbb4" rx="39" ry="47" />
            <path
              d="M92 81c2-33 20-53 47-49 18 2 32 16 38 35-13-8-22-17-27-27-8 20-28 32-58 35Z"
              fill="#69516f"
            />
            <path d="M104 96h4m43 0h4" stroke="#58465f" strokeLinecap="round" strokeWidth="5" />
            <path
              d="M120 111q10 10 20 0"
              fill="none"
              stroke="#b86f89"
              strokeLinecap="round"
              strokeWidth="3"
            />
            <ellipse cx="101" cy="107" fill="#e99cb0" opacity=".52" rx="7" ry="4" />
            <ellipse cx="159" cy="107" fill="#e99cb0" opacity=".52" rx="7" ry="4" />
            <path d="M90 183c18 15 37 21 58 16l25 24H85l5-40Z" fill="#f2c7dc" />
            <path
              d="M89 199c-8 12-13 22-18 37m99-37c10 9 17 20 21 34"
              fill="none"
              stroke="#f5cbb4"
              strokeLinecap="round"
              strokeWidth="15"
            />
            <path
              d="M54 190h152a9 9 0 0 1 9 9v61H45v-61a9 9 0 0 1 9-9Z"
              fill="#82709b"
              stroke="#5b4b69"
              strokeWidth="4"
            />
            <rect x="57" y="201" width="146" height="44" rx="5" fill="#eee7f8" />
            <path d="M77 216h49m-49 11h30" stroke="#c28bab" strokeLinecap="round" strokeWidth="4" />
            <circle cx="142" cy="216" r="4" fill="#eaa8c2" />
            <path
              d="M38 259h184l-17 12H54l-16-12Z"
              fill="#c2b4d7"
              stroke="#5b4b69"
              strokeLinejoin="round"
              strokeWidth="4"
            />
            <path d="M177 38c8-12 22-11 27-1-8 6-16 7-27 1Z" fill="#efb1ca" />
            <path d="M188 24c-10-6-20 1-17 13 9 2 16-2 17-13Z" fill="#f6d5e4" />
            <path d="M218 190v-13" stroke="#c28bab" strokeLinecap="round" strokeWidth="3" />
            <path d="M211 178h15l4 14h-23l4-14Z" fill="#fff1df" stroke="#c28bab" strokeWidth="3" />
            <path d="M230 182h4a5 5 0 0 1 0 10h-3" fill="none" stroke="#c28bab" strokeWidth="3" />
          </svg>
          <div aria-hidden="true" className="code-card">
            <span className="code-muted">const</span> goodIdea = () =&gt; {'{'}
            <br />
            &nbsp;&nbsp;<span className="code-muted">return</span> (
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;
            <span className="code-string">&quot;made with intention&quot;</span>
            <br />
            &nbsp;&nbsp;);
            <br />
            {'}'}
            <span className="code-cursor">_</span>
          </div>
          <span aria-hidden="true" className="creative-sticker">
            CURIOSITY
            <br />
            MODE: ON <span>✳</span>
          </span>
          <svg
            aria-hidden="true"
            className="hero-mascot"
            viewBox="0 0 112 112"
          >
            <path
              d="M56 11v10"
              fill="none"
              stroke="#6b597d"
              strokeLinecap="round"
              strokeWidth="4"
            />
            <circle cx="56" cy="8" r="5" fill="#ec9fc1" />
            <rect
              x="20"
              y="25"
              width="72"
              height="58"
              rx="20"
              fill="#fffaf4"
              stroke="#6b597d"
              strokeWidth="4"
            />
            <path
              d="M20 47H11v18h9m72-18h9v18h-9"
              fill="#eacaf2"
              stroke="#6b597d"
              strokeLinejoin="round"
              strokeWidth="4"
            />
            <circle cx="43" cy="51" r="4" fill="#6b597d" />
            <circle cx="69" cy="51" r="4" fill="#6b597d" />
            <path
              d="M46 64q10 10 20 0"
              fill="none"
              stroke="#d77fa5"
              strokeLinecap="round"
              strokeWidth="4"
            />
            <path
              d="M36 83v11m40-11v11"
              fill="none"
              stroke="#6b597d"
              strokeLinecap="round"
              strokeWidth="5"
            />
            <rect x="39" y="94" width="12" height="7" rx="3.5" fill="#ec9fc1" />
            <rect x="61" y="94" width="12" height="7" rx="3.5" fill="#ec9fc1" />
            <path
              d="m93 20 2.5 5.5L101 28l-5.5 2.5L93 36l-2.5-5.5L85 28l5.5-2.5L93 20Z"
              fill="#fffaf4"
            />
          </svg>
          <span aria-hidden="true" className="art-footer">
            ALWAYS IN BETA · ALWAYS BECOMING
          </span>
        </div>
        <Link aria-label="Read about Livedha" className="scroll-cue" to="/about">
          <span aria-hidden="true" className="scroll-cue-arrow">
            ↓
          </span>
          TAKE A LOOK AROUND
        </Link>
      </section>

      <div className="home-dashboard page-width">
        <div className="dashboard-intro">
          <p className="eyebrow">EXPLORE THE PORTFOLIO</p>
          <p>
            <strong>Choose a page to explore.</strong>
            <span>
              Each part of my portfolio has its own page.
            </span>
          </p>
          <span className="dashboard-motto">DESIGN ✳ BUILD ✳ EXPERIMENT ✳ REPEAT ✳</span>
        </div>

        <nav aria-label="Explore portfolio pages" className="home-directory-grid">
          {directoryCards.map((card) => (
            <Link className="home-route-card" key={card.to} to={card.to}>
              <span aria-hidden="true" className="home-route-number">
                {card.number}
              </span>
              <span className="home-route-copy">
                <strong>{card.title}</strong>
                <span>{card.description}</span>
              </span>
              <ArrowIcon diagonal />
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}

function AboutPage() {
  return (
    <section aria-labelledby="about-title" className="section page-width route-section">
      <SectionHeading
        id="about-title"
        eyebrow="01 / THE PERSON BEHIND THE PIXELS"
        title="A little about me."
        description="A curious engineering student finding her way in frontend development."
      />
      <Reveal className="about-grid">
        <p className="about-lead">
          Hello! I&apos;m <span>Livedha Shri</span> — an Electronics and
          Communication Engineering student exploring frontend development.
        </p>
        <div className="about-copy">
          <p>
            I enjoy building responsive websites and learning modern frontend
            technologies. I work with HTML, CSS, JavaScript, and React, and
            I&apos;m continuously improving my problem-solving and development
            skills.
          </p>
          <Link className="text-link" to="/projects">
            See what I&apos;m building <ArrowIcon />
          </Link>
        </div>
      </Reveal>
      <Reveal className="about-note">
        <span aria-hidden="true" className="note-star">
          ✳
        </span>
        <p>
          CURRENTLY EXPLORING
          <strong>Modern frontend technologies</strong>
        </p>
        <span aria-hidden="true" className="note-arrow">
          ↗
        </span>
      </Reveal>
    </section>
  );
}

function SkillsPage() {
  return (
    <section aria-labelledby="skills-title" className="section section--tint">
      <div className="page-width route-section">
        <SectionHeading
          id="skills-title"
          eyebrow="02 / MY TOOLKIT"
          title="Things I bring to the table."
          description="The technologies I use to build responsive, interactive web experiences."
        />
        <Reveal className="skills-grid">
          {skills.map((skill, index) => (
            <article className="skill-card" key={skill.name}>
              <span className="skill-number">0{index + 1}</span>
              <h2>{skill.name}</h2>
              <p>{skill.group}</p>
              <span className="skill-description">{skill.description}</span>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = [
    'All',
    ...new Set(projects.map((project) => project.category)),
  ];
  const visibleProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section aria-labelledby="projects-title" className="section page-width route-section">
      <SectionHeading
        id="projects-title"
        eyebrow="03 / SELECTED WORK"
        title="A few things I&apos;ve made."
        description="A collection of ideas explored, problems untangled, and things brought to life."
      />
      <Reveal aria-label="Filter projects by type" className="project-filters">
        {categories.map((category) => (
          <button
            aria-pressed={activeCategory === category}
            className={`project-filter${activeCategory === category ? ' project-filter--active' : ''}`}
            key={category}
            onClick={() => setActiveCategory(category)}
            type="button"
          >
            {category}
            <span>
              {category === 'All'
                ? projects.length
                : projects.filter((project) => project.category === category)
                    .length}
            </span>
          </button>
        ))}
      </Reveal>
      <Reveal aria-live="polite" className="projects-grid">
        {visibleProjects.map((project) => (
          <article
            className={`project-card ${project.className}`}
            key={project.number}
          >
            <div aria-hidden="true" className="project-art">
              <span className="project-art-number">{project.mark}</span>
              <span className="project-art-shape" />
              <span className="project-art-label">MADE WITH INTENTION</span>
            </div>
            <div className="project-details">
              <p className="eyebrow">{project.type}</p>
              <h2>{project.name}</h2>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
              {project.href && (
                <a
                  aria-label={`View ${project.name} source on GitHub`}
                  className="project-link"
                  href={project.href}
                  rel="noreferrer"
                  target="_blank"
                >
                  <ArrowIcon diagonal />
                </a>
              )}
            </div>
          </article>
        ))}
      </Reveal>
    </section>
  );
}

function TimelinePage({ eyebrow, title, description, entries }) {
  const id = title.toLowerCase();

  return (
    <section
      aria-labelledby={`${id}-title`}
      className="section section--tint timeline-page"
    >
      <div className="page-width route-section">
        <SectionHeading
          id={`${id}-title`}
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
        <Reveal className="timeline-list">
          {entries.map((entry) => (
            <article className="timeline-item" key={entry.title}>
              <span aria-hidden="true" className="timeline-icon">
                ✿
              </span>
              <span aria-hidden="true" className="timeline-dot" />
              <h2>{entry.title}</h2>
              <p className="timeline-description">{entry.description}</p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function ContactPage() {
  return (
    <section aria-labelledby="contact-title" className="contact-section contact-page">
      <Reveal className="contact-inner page-width">
        <div>
          <p className="eyebrow">06 / YOUR TURN</p>
          <h1 id="contact-title">
            Have a good one
            <br />
            <span>in mind?</span>
          </h1>
          <p className="contact-description">
            I&apos;d love to hear what you&apos;re working on, what you&apos;re
            curious about, or just say hello.
          </p>
          <a
            className="button button--lime"
            href="https://github.com/Livedha"
            rel="noreferrer"
            target="_blank"
          >
            Connect on GitHub <ArrowIcon diagonal />
          </a>
        </div>
        <div aria-hidden="true" className="contact-stamp">
          <span>LET&apos;S</span>
          <strong>
            MAKE
            <br />
            SOMETHING
            <br />
            GOOD
          </strong>
          <span>✳ TOGETHER ✳</span>
        </div>
      </Reveal>
    </section>
  );
}

function NotFoundPage() {
  return (
    <section className="section page-width route-section">
      <SectionHeading
        eyebrow="404 / PAGE NOT FOUND"
        title="Looks like this page wandered off."
        description="Use the navigation to explore the portfolio."
      />
      <Link className="button button--dark" to="/">
        Back to home <ArrowIcon />
      </Link>
    </section>
  );
}

function PortfolioLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [nightTheme, setNightTheme] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
    document.title = `${pageTitles[location.pathname] ?? 'Page not found'} — Livedha Shri`;
  }, [location.pathname]);

  return (
    <div className="portfolio-shell" data-theme={nightTheme ? 'night' : 'day'}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <NavLink
          aria-label="Livedha Shri, home"
          className="wordmark"
          end
          to="/"
        >
          Livedha Shri <span aria-hidden="true">♡</span>
        </NavLink>
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="menu-toggle"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
          type="button"
        >
          <span />
          <span />
        </button>
        <nav
          aria-label="Main navigation"
          className={`site-nav${menuOpen ? ' site-nav--open' : ''}`}
        >
          {navigation.map((item) => (
            <NavLink
              className={({ isActive }) =>
                `nav-link${isActive ? ' nav-link--active' : ''}`
              }
              end={item.to === '/'}
              key={item.to}
              onClick={() => setMenuOpen(false)}
              to={item.to}
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink
            className="nav-contact"
            onClick={() => setMenuOpen(false)}
            to="/contact"
          >
            Contact <ArrowIcon diagonal />
          </NavLink>
        </nav>
        <button
          aria-label={nightTheme ? 'Switch to soft theme' : 'Switch to night theme'}
          aria-pressed={nightTheme}
          className="theme-toggle"
          onClick={() => setNightTheme((isNight) => !isNight)}
          type="button"
        >
          <span aria-hidden="true">{nightTheme ? '☀' : '☾'}</span>
        </button>
      </header>

      <main id="main">
        <div className="route-page" key={location.pathname}>
          <Routes>
            <Route element={<HomePage />} path="/" />
            <Route element={<AboutPage />} path="/about" />
            <Route element={<SkillsPage />} path="/skills" />
            <Route element={<ProjectsPage />} path="/projects" />
            <Route
              element={
                <TimelinePage
                  description="The engineering studies that shape how I approach problems."
                  entries={education}
                  eyebrow="04 / WHAT I AM LEARNING"
                  title="Education"
                />
              }
              path="/education"
            />
            <Route
              element={
                <TimelinePage
                  description="My first steps into the professional frontend world."
                  entries={experience}
                  eyebrow="05 / THE JOURNEY SO FAR"
                  title="Experience"
                />
              }
              path="/experience"
            />
            <Route element={<ContactPage />} path="/contact" />
            <Route element={<NotFoundPage />} path="*" />
          </Routes>
        </div>
      </main>

      <footer className="site-footer page-width">
        <NavLink
          aria-label="Livedha Shri, home"
          className="wordmark"
          end
          to="/"
        >
          ls<span>.</span>
        </NavLink>
        <p>
          Designed with care. Built by Livedha Shri.
          <span aria-hidden="true" className="footer-sparkle">
            {' '}
            ✦
          </span>
        </p>
        <a
          aria-label="Visit Livedha Shri on GitHub"
          className="footer-social"
          href="https://github.com/Livedha"
          rel="noreferrer"
          target="_blank"
        >
          GitHub <ArrowIcon diagonal />
        </a>
        <NavLink className="back-to-top" to="/">
          Back to home ↑
        </NavLink>
      </footer>
    </div>
  );
}

function App() {
  return (
    <HashRouter>
      <PortfolioLayout />
    </HashRouter>
  );
}

export default App;
