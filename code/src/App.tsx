import { useEffect, useRef, useState } from 'react';

const chapters = [
  { id: 'experience', number: '01', name: 'Experience', caption: 'Where I’ve worked & what I’ve learned', tint: 'fern', icon: 'sprig' },
  { id: 'projects', number: '02', name: 'Projects', caption: 'Things I’m making & ideas I’m testing', tint: 'sand', icon: 'mountain' },
  { id: 'resume', number: '03', name: 'Résumé', caption: 'The short version, all in one place', tint: 'water', icon: 'page' },
  { id: 'interests', number: '04', name: 'Interests', caption: 'Rabbit holes, reading & little observations', tint: 'rose', icon: 'flower' },
] as const;

type Page = 'home' | typeof chapters[number]['id'];
type Icon = typeof chapters[number]['icon'] | 'arrow' | 'north' | 'star' | 'spark' | 'back' | 'clover';

function Drawing({ name, className }: { name: Icon; className?: string }) {
  const drawings = {
    sprig: <><path d="M12 41C20 35 27 24 32 7M21 31C13 31 9 27 8 21c8 0 12 3 13 10Zm5-8c-7-1-10-5-9-11 6 2 9 6 9 11Zm4-9c-3-4-2-8 3-12 2 5 1 9-3 12ZM17 36c6-7 12-8 18-6-4 6-10 8-18 6Zm8-11c4-6 9-8 15-7-3 6-8 9-15 7Zm5-10c3-5 7-7 12-7-2 5-6 8-12 7Z"/><path d="m10 23 9 6m1-14 5 6m2 3 10-4m-17 15 11-4" opacity=".65"/></>,
    mountain: <><path d="M3 36 15 18l6 8L30 9l15 27H3Z"/><path d="m25 19 5-3 5 3M12 23l3-2 3 2m2 11 6-11m10 3 5 8M9 41h29"/><circle cx="11" cy="10" r="3"/><path d="M20 8h4m14 4h4"/></>,
    page: <><path d="m12 7 20-2 6 6-2 29-25 1 1-34Z"/><path d="m32 5-1 8 7-2M17 17l11-1m-11 7 14-1m-14 7 14-1m-14 7 8-1M8 13 6 44l24 1"/><path d="m32 35 2-2m-4 4 1-3"/></>,
    flower: <><path d="M24 43c2-8 2-14 1-23m1 16c3-6 8-8 13-7-3 6-8 8-13 7Zm-1 3c-5-6-9-6-14-5 3 5 8 7 14 5Z"/><path d="M23 13c-9-6-13 3-5 5-7 5-1 11 5 5 2 9 10 6 7-2 8 2 10-6 2-7 5-6-2-11-6-4-1-8-9-6-3 3Z"/><circle cx="25.5" cy="17" r="2.7"/><path d="M9 12v6m-3-3h6m28 3v6m-3-3h6"/></>,
    arrow: <path d="M10 24h27m-10-10 10 10-10 10"/>,
    north: <path d="M13 35 35 13M17 13h18v18"/>,
    back: <path d="M38 24H11m10-10L11 24l10 10"/>,
    star: <path d="M24 4c0 12 6 19 19 20-13 1-19 8-19 20-1-12-7-19-20-20C17 23 23 16 24 4Z"/>,
    spark: <path fill="currentColor" stroke="none" d="M24 2.5c.6 12.2 6.4 19.2 21.5 21.5C30.4 26.2 24.6 33.4 24 45.5 23.4 33.4 17.6 26.2 2.5 24 17.6 21.7 23.4 14.7 24 2.5Z"/>,
    clover: <><path fill="currentColor" stroke="none" d="M24 28c-9-1-15-11-9-18 6 1.5 9 8 9 18Zm0 0c1-9 11-15 18-9-1.5 6-8 9-18 9Zm0 0c9 1 15 11 9 18-6-1.5-9-8-9-18Zm0 0c-1 9-11 15-18 9 1.5-6 8-9 18-9Z"/><path d="M24 30c1 8 3 14 1 18"/></>,
  };
  return <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{drawings[name]}</svg>;
}

function Postcard() {
  const [missing, setMissing] = useState(false);
  const [studyMissing, setStudyMissing] = useState(false);
  return <div className="postcard-area">
    <div className="contact-sheet" aria-hidden="true" />
    <div className="graph-scrap" aria-hidden="true" />
    <svg className="paperclip" viewBox="0 0 32 76" fill="none" aria-hidden="true"><path d="M24 52V16a10 10 0 0 0-20 0v47a7 7 0 0 0 14 0V21a4 4 0 0 0-8 0v37" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"/></svg>
    <figure className="postcard">
      <span className="washi landscape-tape" aria-hidden="true" />
      {missing ? <div className="photo-fallback"><Drawing name="mountain" /> Alpine meadow photograph unavailable</div> : <img className="meadow" src="/alpine-meadow.png" alt="Wildflowers in an alpine meadow with fir trees and misty mountain ridges" width="1280" height="960" onError={() => setMissing(true)} />}
      <div className="photo-stickers" aria-hidden="true">
        <span className="scrap scrap-a">the long way</span>
        <span className="scrap scrap-b">home</span>
        <Drawing name="spark" />
        <Drawing name="spark" />
        <Drawing name="spark" />
      </div>
      <span className="washi photo-tape" aria-hidden="true" />
      <figcaption><span>the long way home</span><Drawing name="spark" /></figcaption>
    </figure>
    <figure className="specimen">
      <span className="washi specimen-tape" aria-hidden="true" />
      {studyMissing ? <div className="specimen-fallback"><Drawing name="sprig" /><span>Photo unavailable</span></div> : <img src="/field-study.jpg" alt="A fern frond and a single daisy in the shade" width="640" height="480" onError={() => setStudyMissing(true)} />}
      <figcaption>No. 02 — trailside</figcaption>
    </figure>
    <div className="postal" aria-hidden="true"><svg viewBox="0 0 145 78" fill="none"><g stroke="currentColor"><circle cx="107" cy="39" r="34"/><circle cx="107" cy="39" r="29" strokeDasharray="2 2"/><path d="M0 23c23 15 45-15 69 0M0 32c23 15 45-15 69 0M0 41c23 15 45-15 69 0M0 50c23 15 45-15 69 0M88 30h38m-38 18h38"/></g><g fill="currentColor" textAnchor="middle" fontSize="13" fontFamily="Caveat, cursive"><text x="107" y="43">by trail</text></g></svg></div>
    <div className="binder" aria-hidden="true"><span /><span /></div>
    <Drawing name="clover" className="clover" />
    <div className="torn-scrap" aria-hidden="true">pressed between the pages</div>
    <div className="margin-note" aria-hidden="true"><svg viewBox="0 0 53 31" fill="none"><path d="M51 26C31 31 12 23 4 4m0 0 1 12M4 4l12 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg> always take the scenic route</div>
  </div>;
}

function Home() {
  return <>
    <section className="hero" aria-labelledby="page-title">
      <div className="hero-copy">
        <p className="eyebrow journal-label">A DIGITAL FIELD JOURNAL</p>
        <h1 id="page-title">Notes from<br /><em>the field.</em><Drawing name="star" className="title-star" /></h1>
        <div className="intro-note">
          <Drawing name="clover" className="note-clover" />
          <p className="intro">Hi, I’m a software developer drawn to <strong>climate tech</strong>, <strong>community</strong>, and <strong>education</strong>. This is my little corner of the internet to collect what I’m making, noticing, and learning along the way.</p>
        </div>
        <a className="text-link" href="#projects"><span>Explore my work</span><Drawing name="arrow" /></a>
      </div>
      <Postcard />
    </section>
    <section className="contents" aria-labelledby="index-title">
      <div className="section-line"><h2 id="index-title">The field guide</h2><span className="hand">a little map of this place <Drawing name="star" /></span></div>
      <div className="chapter-grid">{chapters.map(chapter => <a className={`chapter ${chapter.tint}`} href={`#${chapter.id}`} key={chapter.id}>
        <span className="tape" aria-hidden="true" />
        <span className="chapter-top"><span className="eyebrow">{chapter.number} /</span><Drawing name={chapter.icon} className="chapter-art" /></span>
        <h3>{chapter.name}</h3>
        <p>{chapter.caption}</p>
        <Drawing name="spark" className="chapter-spark" />
        <Drawing name="north" className="chapter-arrow" />
      </a>)}</div>
    </section>
    <section className="postscript">
      <div className="ps-stars" aria-hidden="true">{[0, 1, 2, 3, 4, 5, 6].map(n => <Drawing name="spark" key={n} />)}</div>
      <p className="eyebrow"><Drawing name="spark" /> in the margins</p>
      <div><h2>What makes a tool worth keeping?</h2><p>I’m curious about software that becomes more useful as more neighbors, students, or collaborators get to shape it.</p><a className="text-link" href="#interests"><span>More things I’m thinking about</span><Drawing name="arrow" /></a></div>
    </section>
  </>;
}

const entries = {
  experience: [
    { label: '01 / ENGINEERING', title: 'Building useful software', text: 'I’m drawn to the work of making complicated things easier to understand and easier to use.' },
    { label: '02 / COLLABORATION', title: 'Building with, not just for', text: 'I want to work alongside the people using a tool, make time for feedback, and share what I learn along the way.' },
    { label: '03 / LEARNING', title: 'Making knowledge easier to share', text: 'I’m interested in documentation, examples, and small experiments that give someone else a place to start.' },
  ],
  projects: [
    { label: '01 / CONCEPT · CLIMATE TECH', title: 'A neighborhood heat map', text: 'What if neighbors could mark shady walking routes, water fountains, and cool public spaces on one accessible map?' },
    { label: '02 / CONCEPT · COMMUNITY', title: 'A local skill swap', text: 'An idea for connecting people who want to teach a skill with neighbors who want to learn it, without turning every exchange into a transaction.' },
    { label: '03 / CONCEPT · EDUCATION', title: 'Small lessons, open notebooks', text: 'A collection of short, remixable coding exercises that invite beginners to change one thing and see what happens.' },
  ],
  interests: [
    { label: '01 / CLIMATE TECH', title: 'Tools for a warmer world', text: 'I’m curious about how local climate data can help people make decisions about the places they live, from finding shade to preparing for extreme heat.' },
    { label: '02 / COMMUNITY', title: 'Digital spaces that feel like places', text: 'What makes people feel welcome enough to contribute, and supported enough to come back? I keep coming back to the small details: good introductions, clear norms, and room to listen.' },
    { label: '03 / EDUCATION', title: 'Learning out loud', text: 'A rough notebook can be more useful than a polished answer. I’m interested in ways to make questions, false starts, and discoveries part of what we share.' },
  ],
};

function ChapterPage({ id }: { id: Exclude<Page, 'home'> }) {
  const chapter = chapters.find(item => item.id === id)!;
  const subtitles = {
    experience: 'The kind of work I do and how I like to do it.',
    projects: 'A sketchbook of software ideas at the intersection of people, place, and technology.',
    resume: 'A short introduction to my work and the areas I’d like to explore next.',
    interests: 'Loose notes on the things that keep getting my attention.',
  };
  return <article className="inner">
    <a className="text-link back" href="#home"><Drawing name="back" /> Back to the field guide</a>
    <div className={`inner-heading ${chapter.tint}`}>
      <div><p className="eyebrow">FIELD GUIDE / {chapter.number}</p><h1 id="page-title">{chapter.name}</h1><p>{subtitles[id]}</p></div>
      <Drawing name={chapter.icon} />
    </div>
    {id === 'resume' ? <div className="resume">
      <div className="resume-toolbar"><p className="eyebrow">RÉSUMÉ / DRAFT</p><button type="button" onClick={() => window.print()}>Print or save as PDF <Drawing name="north" /></button></div>
      <h2>Software developer</h2><p>Interested in building software for climate action, stronger communities, and education.</p>
      <h3>Work history & education</h3><p>Career and education details haven’t been added to this draft yet.</p>
      <h3>Areas of interest</h3><p>Climate tech · Community-centered tools · Learning and education</p>
    </div> : <div className="entries">
      {id === 'experience' && <p className="editorial-note">A note on this draft: specific roles and dates haven’t been added yet.</p>}
      {entries[id].map(entry => <section className="entry" key={entry.title}><p className="eyebrow">{entry.label}</p><div><h2>{entry.title}</h2><p>{entry.text}</p></div></section>)}
    </div>}
  </article>;
}

function getPage(): Page {
  const hash = window.location.hash.slice(1);
  return chapters.find(chapter => chapter.id === hash)?.id ?? 'home';
}

export default function App() {
  const [page, setPage] = useState(getPage);
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  useEffect(() => {
    const navigate = () => setPage(getPage());
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, []);
  useEffect(() => {
    document.title = page === 'home' ? 'Field Notes — A developer’s field journal' : `${chapters.find(item => item.id === page)?.name} — Field Notes`;
    if (first.current) { first.current = false; return; }
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [page]);

  return <div className="site">
    <a className="skip" href="#main-content" onClick={event => { event.preventDefault(); main.current?.focus(); }}>Skip to content</a>
    <header className="header"><div className="wrap header-inner">
      <a className="brand" href="#home"><span className="brand-mark"><Drawing name="sprig" /></span><span>Field Notes<span className="brand-period">.</span></span></a>
      <nav aria-label="Main navigation"><a href="#home" aria-current={page === 'home' ? 'page' : undefined}>Home</a>{chapters.map(item => <a key={item.id} href={`#${item.id}`} aria-current={page === item.id ? 'page' : undefined}>{item.name}</a>)}</nav>
    </div></header>
    <main id="main-content" className="wrap" ref={main} tabIndex={-1}>{page === 'home' ? <Home /> : <ChapterPage id={page} />}</main>
    <footer className="wrap footer"><a className="footer-brand" href="#home"><Drawing name="sprig" /> Field Notes</a><span>A little corner of the internet.</span></footer>
  </div>;
}
