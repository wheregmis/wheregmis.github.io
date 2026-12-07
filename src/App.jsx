import { useEffect, useState } from 'react';
import { profile, featured, library, privateThemes, experience, toolkit } from './data.js';
import { posts } from './blog-data.js';
import stats from './github-stats.json';
import ThemeToggle from './ThemeToggle';
import SpringDemo from './SpringDemo';
import { navigateToSection } from './navigation.js';

const sections = [['work', 'Work'], ['open-source', 'Open source'], ['github', 'GitHub'], ['journey', 'Journey'], ['writing', 'Writing']];
const number = value => new Intl.NumberFormat('en-US').format(value);
const compact = value => (value >= 10000 ? `${(value / 1000).toFixed(value >= 100000 ? 0 : 1)}k` : number(value));
const shortDate = iso => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const crateDownloads = name => stats.crates.find(crate => crate.name === name)?.downloads;

const Arrow = () => <svg className="arrow" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 18 18 6M8 6h10v10" /></svg>;
const Star = () => <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2 3.1 6.6 7.1.9-5.2 4.9 1.4 7.1L12 18l-6.4 3.5L7 14.4 1.8 9.5l7.1-.9z" /></svg>;
const External = ({ href, children, className = 'text-link' }) => <a className={className} href={href} target="_blank" rel="noreferrer">{children} <Arrow /></a>;

function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      items.forEach(item => item.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);
}

function useActiveSection(ids) {
  const [active, setActive] = useState('');
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: '-25% 0px -60% 0px' });
    ids.forEach(id => { const element = document.getElementById(id); if (element) observer.observe(element); });
    return () => observer.disconnect();
  }, [ids]);
  return [active, setActive];
}

const observed = ['home', ...sections.map(([id]) => id), 'contact'];

function Stars({ repo }) {
  const count = stats.repoStars[repo];
  if (!count) return null;
  return <span className="stars" title={`${number(count)} GitHub stars`}><Star /> {number(count)}<span className="sr-only"> GitHub stars</span></span>;
}

function ProjectVisual({ id }) {
  if (id === 'threadlane') {
    return <figure className="shot">
      <a href="https://github.com/wheregmis/threadlane" target="_blank" rel="noreferrer" aria-label="Open Threadlane on GitHub">
        <img src="/images/threadlane-chat.webp" width="1620" height="833" loading="lazy" alt="Threadlane desktop app: a project lead agent plans an audit log export as two tasks and waits for approval before anything is pushed" />
      </a>
      <figcaption>The lead plans the work, splits it into tasks, and asks before anything is pushed. Screenshot from the project README.</figcaption>
    </figure>;
  }
  if (id === 'dioxus-motion') return <SpringDemo />;
  if (id === 'doko') {
    return <div className="terminal" role="img" aria-label="Terminal session: install the doko command, create a new app and start the dev server">
      <div className="terminal-bar"><span /><span /><span /><small>zsh</small></div>
      <pre><code><b>$</b> cargo install doko-cli{'\n'}<b>$</b> doko new my-app && cd my-app{'\n'}<b>$</b> doko generate scaffold{'\n'}<b>$</b> doko dev{'\n'}<i># one doko.toml in, wrangler.toml,{'\n'}# typed bindings and glue code out</i></code></pre>
      <svg className="basket" viewBox="0 0 128 128" aria-hidden="true">
        <defs><clipPath id="basket-body"><path d="M27 46 Q33 84 55 110 L73 110 Q95 84 101 46 Z" /></clipPath></defs>
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <g clipPath="url(#basket-body)" strokeWidth="2">
            <path d="M10 40 60 120M22 40 72 120M34 40 84 120M46 40 96 120M58 40 108 120M70 40 120 120" />
            <path d="M118 40 68 120M106 40 56 120M94 40 44 120M82 40 32 120M70 40 20 120M58 40 8 120" />
            <path d="M20 64H108M20 86H108" strokeWidth="4" />
          </g>
          <path d="M27 46 Q33 84 55 110 L73 110 Q95 84 101 46" strokeWidth="4" />
          <ellipse cx="64" cy="46" rx="38" ry="7" strokeWidth="4" />
          <path d="M28 47C20 4 108 4 100 47" strokeWidth="2.5" />
        </g>
      </svg>
    </div>;
  }
  return <div className="targets" role="img" aria-label="One widget tree rendering to macOS, Linux, Windows and the web">
    <div className="targets-source"><small>ONE WIDGET TREE</small><strong>Container → List → Button</strong></div>
    <div className="targets-lines" aria-hidden="true"><span /><span /><span /><span /></div>
    <ul>{['macOS', 'Linux', 'Windows', 'Web · DOM'].map(target => <li key={target}>{target}</li>)}</ul>
  </div>;
}

export default function App() {
  const [active, setActive] = useActiveSection(observed);
  useReveal();

  const go = (event, id) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigateToSection(id);
    setActive(id);
  };

  const languageTotal = stats.languages.reduce((sum, language) => sum + language.count, 0);
  const topLanguages = stats.languages.slice(0, 6);
  const otherCount = languageTotal - topLanguages.reduce((sum, language) => sum + language.count, 0);
  const languageRows = otherCount > 0 ? [...topLanguages, { name: 'Other', count: otherCount }] : topLanguages;
  const headline = [
    { value: number(stats.stars), label: 'GitHub stars', note: 'across public repositories' },
    { value: compact(stats.crateDownloads), label: 'crate downloads', note: 'on crates.io' },
    { value: number(stats.publicRepos), label: 'public repositories', note: `since ${stats.since}` },
    { value: number(stats.activeLastYear), label: 'repos shipped to', note: 'in the last 12 months' },
  ];

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="nav-shell">
      <header className="header wrap">
        <a className="wordmark" href="#home" onClick={event => go(event, 'home')} aria-label="Sabin Regmi, home"><span aria-hidden="true">sabin<b>/</b>regmi</span></a>
        <nav aria-label="Main navigation">
          {sections.map(([id, name]) => <a key={id} href={`#${id}`} onClick={event => go(event, id)} aria-current={active === id ? 'location' : undefined}>{name}</a>)}
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <a className="button small" href="#contact" onClick={event => go(event, 'contact')}>Say hello</a>
        </div>
      </header>
    </div>

    <main id="main">
      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="live-dot" aria-hidden="true" /> Software engineer · Rust · Energy systems</p>
          <h1>Rust for batteries by day, <em>tools for builders</em> by night.</h1>
          <p className="lede">I’m Sabin. At TROES Corp I write the controllers and monitoring systems behind battery energy storage. In the open I build animation libraries, UI frameworks and agent tooling, all in Rust.</p>
          <div className="hero-actions">
            <a className="button" href="#work" onClick={event => go(event, 'work')}>See the work</a>
            <External href={profile.github}>github.com/wheregmis</External>
          </div>
        </div>
        <aside className="readout" aria-label="At a glance">
          <div className="readout-head">
            <img src="/images/avatar.png" width="44" height="44" alt="Illustrated portrait of Sabin Regmi" />
            <div><strong>Sabin Regmi</strong><small>@wheregmis</small></div>
            <span className="readout-status"><span className="live-dot" aria-hidden="true" /> shipping</span>
          </div>
          <dl>
            <div><dt>now</dt><dd>Software Engineer, TROES Corp</dd></div>
            <div><dt>focus</dt><dd>Battery controllers, remote monitoring</dd></div>
            <div><dt>building</dt><dd>Threadlane, doko</dd></div>
            <div><dt>known for</dt><dd>Dioxus Motion</dd></div>
          </dl>
          <div className="readout-stats">
            <div><strong>{number(stats.stars)}</strong><small>stars</small></div>
            <div><strong>{compact(stats.crateDownloads)}</strong><small>downloads</small></div>
            <div><strong>{number(stats.publicRepos)}</strong><small>public repos</small></div>
          </div>
        </aside>
      </section>

      <section className="section wrap" id="work">
        <div className="section-head" data-reveal>
          <p className="eyebrow">01 · Selected work</p>
          <h2>Four projects I keep coming back to.</h2>
        </div>
        {featured.map((project, index) => <article className="project" key={project.id} data-reveal data-lead={index === 0} data-flip={index > 0 && index % 2 === 0}>
          <div className="project-copy">
            <p className="project-kind"><span>{String(index + 1).padStart(2, '0')}</span> {project.kind}</p>
            <h3><a href={project.href} target="_blank" rel="noreferrer">{project.title}</a></h3>
            <p className="project-tagline">{project.tagline}</p>
            <p>{project.description}</p>
            <ul className="points">{project.points.map(point => <li key={point}>{point}</li>)}</ul>
            <div className="project-meta">
              <Stars repo={project.repo} />
              {project.crate && crateDownloads(project.crate) >= 1000 ? <span className="stars">{number(crateDownloads(project.crate))} downloads</span> : null}
              <ul className="tags" aria-label="Technologies">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
            </div>
            <div className="project-links">{project.links.map(link => <External key={link.href} href={link.href}>{link.label}</External>)}</div>
          </div>
          <div className="project-visual"><ProjectVisual id={project.id} /></div>
        </article>)}
      </section>

      <section className="section wrap" id="open-source">
        <div className="section-head" data-reveal>
          <p className="eyebrow">02 · Open source</p>
          <h2>More from the workbench.</h2>
          <p className="section-note">Libraries and tools that came out of building the bigger things.</p>
        </div>
        <ul className="library">{library.map(item => <li key={item.repo} data-reveal>
          <a href={item.href} target="_blank" rel="noreferrer">
            <div className="library-top"><h3>{item.title}</h3><Stars repo={item.repo} /></div>
            <p>{item.description}</p>
            <div className="library-foot"><span>{item.tags.join(' · ')}</span><Arrow /></div>
          </a>
        </li>)}
          <li className="library-more" data-reveal>
            <a href={`${profile.github}?tab=repositories`} target="_blank" rel="noreferrer">
              <h3>{number(stats.publicRepos)} public repositories and counting.</h3>
              <div className="library-foot"><span>Browse everything on GitHub</span><Arrow /></div>
            </a>
          </li>
        </ul>
      </section>

      <section className="band" id="github">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <p className="eyebrow">03 · GitHub, in numbers</p>
            <h2>Open source, by the numbers.</h2>
            <p className="section-note">Public repositories only. Snapshot from {shortDate(stats.generatedAt)}.</p>
          </div>
          <dl className="numbers" data-reveal>{headline.map(item => <div key={item.label}><dd>{item.value}</dd><dt>{item.label}<small>{item.note}</small></dt></div>)}</dl>
          <div className="github-grid">
            <div className="panel" data-reveal>
              <h3>Languages by repository</h3>
              <ul className="languages">{languageRows.map(language => <li key={language.name}>
                <span>{language.name}</span>
                <span className="bar" aria-hidden="true"><i style={{ width: `${(language.count / languageRows[0].count) * 100}%` }} /></span>
                <span className="count">{language.count}<span className="sr-only"> repositories</span></span>
              </li>)}</ul>
            </div>
            <div className="panel" data-reveal>
              <h3>Recently pushed</h3>
              <ul className="recent">{stats.recent.slice(0, 6).map(repo => <li key={repo.name}>
                <a href={`${profile.github}/${repo.name}`} target="_blank" rel="noreferrer">{repo.name}</a>
                <span>{repo.language || 'Docs'}</span>
                <time dateTime={repo.pushedAt}>{shortDate(repo.pushedAt)}</time>
              </li>)}</ul>
            </div>
          </div>
          <div className="private" data-reveal>
            <div className="private-head">
              <h3>Behind closed repos</h3>
              <p>Not everything is public. A good share of what I build lives in private repositories. These are the areas, without the details.</p>
            </div>
            <ul>{privateThemes.map(theme => <li key={theme.title}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
              <h4>{theme.title}</h4>
              <p>{theme.description}</p>
              <small>{theme.stack}</small>
            </li>)}</ul>
          </div>
        </div>
      </section>

      <section className="section wrap" id="journey">
        <div className="section-head" data-reveal>
          <p className="eyebrow">04 · Journey</p>
          <h2>Where software meets the physical world.</h2>
        </div>
        <div className="journey">
          <ol className="timeline">{experience.map(job => <li key={job.company} data-reveal>
            <p className="timeline-date">{job.date}</p>
            <div>
              <h3>{job.role} <span>· {job.company}</span></h3>
              <p>{job.description}</p>
              <ul className="tags" aria-label="Technologies">{job.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
            </div>
          </li>)}</ol>
          <aside className="toolkit" data-reveal aria-label="Toolkit">
            <p>My work spans battery management, energy monitoring, and tools that make building interfaces more enjoyable. Rust is the recurring thread: reliability at the system level, room to experiment at the interface.</p>
            {toolkit.map(group => <div key={group.area}><h3>{group.area}</h3><ul className="tags">{group.items.map(item => <li key={item}>{item}</li>)}</ul></div>)}
          </aside>
        </div>
      </section>

      <section className="section wrap" id="writing">
        <div className="section-head" data-reveal>
          <p className="eyebrow">05 · Writing</p>
          <h2>Notes from building things.</h2>
        </div>
        <ul className="posts">{posts.map(post => <li key={post.slug} data-reveal>
          <a href={`#/blog/${post.slug}`}>
            <time dateTime={post.isoDate}>{post.date}</time>
            <div><h3>{post.title}</h3><p>{post.description}</p></div>
            <span className="post-meta">{post.readingMinutes} min read <Arrow /></span>
          </a>
        </li>)}</ul>
      </section>
    </main>

    <footer id="contact" className="contact">
      <div className="wrap">
        <p className="eyebrow">06 · Contact</p>
        <h2>Working on energy systems, Rust tooling, or something that needs both?</h2>
        <div className="contact-actions">
          <External className="button" href={profile.linkedin}>Connect on LinkedIn</External>
          <External href={profile.github}>GitHub</External>
          <External href={profile.x}>X / Twitter</External>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Sabin Regmi</span>
          <a href="#home" onClick={event => go(event, 'home')}>Back to top ↑</a>
        </div>
      </div>
    </footer>
  </>;
}
