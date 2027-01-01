/* matsuokengo.com UI kit — components */
const { useRef: useRefC, useEffect: useEffectC, useState: useStateC } = React;

/* ── Typed ── a text that retypes itself when the language changes, through the frames
   named `ime` in Japanese. React renders the first text; after that retype owns it. ── */
function Typed({ as: Tag = "span", lang, of, ime, ...rest }) {
  const ref = useRefC(null);
  const text = of(MK_DATA[lang]);
  const [first] = useStateC(text);
  const shown = useRefC(text);
  useEffectC(() => {
    if (shown.current === text) return;
    shown.current = text;
    retype(ref.current, text, lang === "ja" ? MK_DATA.ime[ime] : null, imeDelay);
  }, [text]);
  return <Tag ref={ref} {...rest}>{first}</Tag>;
}

/* ── Nav with EN/JA language toggle ── */
function Nav({ lang, setLang }) {
  const [scrolled, setScrolled] = useStateC(false);
  useEffectC(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav className={"mk-nav" + (scrolled ? " scrolled" : "")}>
      <a href="#" className="nav-logo">MK</a>
      <div className="nav-right">
        <ul className="nav-links">
          {[["personal", "personal"], ["client-work", "work"], ["school", "school"], ["research", "research"], ["contact", "contact"]].map(([id, name]) => (
            <li key={id}><Typed as="a" href={"#" + id} lang={lang} of={(t) => t.nav[name]} /></li>
          ))}
        </ul>
        <div className="lang-toggle" role="group" aria-label="Language">
          <button className={lang==="en"?"active":""} onClick={() => setLang("en")}>EN</button>
          <button className={lang==="ja"?"active":""} onClick={() => setLang("ja")}>日本</button>
        </div>
      </div>
    </nav>
  );
}

/* ── Glow button (hero) ── */
function GlowButton({ children, href, accent }) {
  const ref = useGlowTilt({ tilt: false });
  return (
    <a ref={ref} href={href} className="hero-btn glow-border" target="_blank" rel="noopener"
       style={accent ? { color: "var(--accent)" } : null}>
      {children}
    </a>
  );
}

/* ── Hero ── */
function Hero({ t, lang }) {
  return (
    <section id="hero">
      <div className="hero-inner">
        <h1>{t.hero.name}</h1>
        <Typed as="p" className="hero-alias" lang={lang} of={(t) => t.hero.alias} ime="alias" />
        <Typed as="p" className="hero-sub" lang={lang} of={(t) => t.hero.sub} ime="sub" />
        <div className="hero-links">
          <GlowButton href="https://github.com/kengomatsuo"><GitHubIcon/> {t.hero.github}</GlowButton>
          <GlowButton href="mailto:kenneth@matsuokengo.com"><MailIcon/> <Typed lang={lang} of={(t) => t.hero.email} /></GlowButton>
        </div>
      </div>
    </section>
  );
}

/* ── Card image (icon tile, text fallback, or placeholder) ── */
function CardImage({ p, lang }) {
  const [failed, setFailed] = useStateC(false);
  if (p.placeholder) {
    return <Typed as="div" className="card-image text placeholder" lang={lang} of={(t) => t.badge[p.placeholder]} />;
  }
  if (failed || !p.icon) {
    const [bg, fg] = (MK_DATA.fallback[p.title] || ["#f0f0f0", "#111"]);
    return <div className="card-image text" style={{ background: bg, color: fg }}>{p.title}</div>;
  }
  return (
    <div className="card-image icon">
      <img src={"../../../../../images/" + p.icon} alt={p.title} onError={() => setFailed(true)} />
    </div>
  );
}

/* ── Project card ── */
function ProjectCard({ p, lang, featured }) {
  const ref = useGlowTilt({ tilt: true });
  return (
    <div className={"card-wrap" + (featured ? " featured" : "")}>
      <article ref={ref} className="project-card glow-border">
        <CardImage p={p} lang={lang} />
        <div className="card-body">
          <div className="card-meta">
            {p.tag && <span className="card-tag">{p.tag}</span>}
            {p.badge && <Typed className="card-badge" lang={lang} of={(t) => t.badge[p.badge]} />}
          </div>
          <h3 className="card-title">{p.title}</h3>
          <Typed as="p" className="card-desc" lang={lang} of={(t) => (t === MK_DATA.ja && p.descJa) || p.desc} />
          <div className="card-actions">
            {p.actions.map((a, i) => (
              <Typed key={i} as={a.static ? "span" : "a"} href={a.static ? null : "#"} className={"card-link" + (a.muted ? " muted" : "")}
                     lang={lang} of={(t) => t.links[a.label]} />
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}

/* ── Section band + grid ── */
function Section({ id, name, alt, slim, items, lang }) {
  const ref = useAppear();
  return (
    <section id={id} className={"band" + (alt ? " alt" : "")}>
      <div className="section-inner">
        <h2 className="section-title appear" ref={ref}><Typed lang={lang} of={(t) => t.sections[name]} ime={"sections." + name} /></h2>
        <div className={"project-grid" + (slim ? " slim" : "")}>
          {items.map((p) => <ProjectCard key={p.title} p={p} lang={lang} featured={p.featured} />)}
        </div>
      </div>
    </section>
  );
}

/* ── Research ── */
function Research({ t, lang }) {
  const ref = useAppear();
  return (
    <section id="research" className="band alt">
      <div className="section-inner">
        <h2 className="section-title"><Typed lang={lang} of={(t) => t.sections.research} /></h2>
        <div className="pub appear" ref={ref}>
          <h3 className="pub-title">{t.research.title}</h3>
          <p className="pub-authors">{t.research.authors}</p>
          <p className="pub-venue">{t.research.venue}</p>
          <Typed as="a" className="card-link" href="https://ieeexplore.ieee.org/document/11291883" target="_blank" rel="noopener" lang={lang} of={(t) => t.research.link} />
        </div>
      </div>
    </section>
  );
}

/* ── Footer ── */
function Footer() {
  const ref = useAppear();
  return (
    <footer id="contact" className="mk-footer appear" ref={ref}>
      <div className="footer-inner">
        <span>Kenneth Fang</span>
        <div className="footer-links">
          <a href="https://github.com/kengomatsuo" target="_blank" rel="noopener">GitHub</a>
          <a href="mailto:kenneth@matsuokengo.com">Email</a>
        </div>
        <span>© 2026</span>
      </div>
    </footer>
  );
}

/* ── Back to top ── */
function BackToTop() {
  const [vis, setVis] = useStateC(false);
  useEffectC(() => {
    const onScroll = () => setVis(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button id="back-to-top" className={vis ? "visible" : ""} aria-label="Back to top"
            onClick={() => window.scrollTo(0, 0)}>
      <ChevronUp/>
    </button>
  );
}

Object.assign(window, { Nav, Hero, GlowButton, ProjectCard, Section, Research, Footer, BackToTop });
