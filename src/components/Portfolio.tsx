import type { CSSProperties } from "react";
import { EMAIL, GITHUB, PHONE, PHONE_LINK, type Content, type Project, type Shot } from "@/content";
import { CopyEmail } from "./CopyEmail";
import { LangSwitch } from "./LangSwitch";
import { Lattice, Teeth } from "./Lattice";
import { Motion } from "./Motion";
import { ServiceArt } from "./ServiceArt";

const SKILLS = ["HTML", "CSS", "JavaScript", "TypeScript", "Bootstrap", "React", "Next.js"];
const mail = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

function Picture({ s, sizes }: { s: Shot; sizes: string }) {
  return (
    <img
      src={`${s.src}.webp`}
      srcSet={s.fit === "phone" ? undefined : `${s.src}-640.webp 640w, ${s.src}.webp ${s.w}w`}
      sizes={sizes}
      width={s.w}
      height={s.h}
      alt={s.alt}
      loading="lazy"
      decoding="async"
    />
  );
}

/** The mini page is drawn three times in the same grid: structure, style, behaviour. */
function Stage({ c }: { c: Content }) {
  const { mini, layers } = c.hero;
  return (
    <div className="stage" aria-hidden="true">
      <div className="iso">
        <div className="plane plane-html">
          <span className="tab" dir="ltr">{layers[0].tag}</span>
          {["nav", "h1", "p", "button", "img"].map((t) => (
            <i key={t} className={`box box-${t}`}><b dir="ltr">&lt;{t}&gt;</b></i>
          ))}
        </div>
        <div className="plane plane-css">
          <span className="tab" dir="ltr">{layers[1].tag}</span>
          {["nav", "h1", "p", "button", "img"].map((t) => (
            <i key={t} className={`box box-${t}`} />
          ))}
          <svg className="box box-img sun" viewBox="0 0 150 160" preserveAspectRatio="xMidYMid slice">
            <circle cx="96" cy="62" r="30" className="sun-disc" />
            <path d="M-10 160 45 65l55 95z" className="hill-a" />
            <path d="M50 160 105 85l55 75z" className="hill-b" />
          </svg>
        </div>
        <div className="plane plane-js">
          <span className="tab" dir="ltr">{layers[2].tag}</span>
          <div className="box box-nav mini-nav"><strong>{mini.brand}</strong>{mini.links.map((l) => <span key={l}>{l}</span>)}</div>
          <div className="box box-h1 mini-h">{mini.h}</div>
          <div className="box box-p mini-p">{mini.p}</div>
          <div className="box box-button mini-btn">{mini.btn}</div>
          <div className="toast"><i />{mini.done}</div>
          <svg className="cursor" viewBox="0 0 24 24"><path d="M4 2 20 12l-7 1.6L9.500 21z" /></svg>
        </div>
      </div>
    </div>
  );
}

function ProjectChapter({ p }: { p: Project }) {
  return (
    <article id={p.id} className={`project project-${p.id}`}>
      <Teeth />
      <header className="project-head wrap">
        <h3 className="display project-name wipe">{p.name}</h3>
        <div className="project-intro">
          <p className="project-line">{p.line}</p>
          {p.link && (
            <a className="btn btn-solid" href={p.link.href} target="_blank" rel="noopener">{p.link.label}</a>
          )}
        </div>
        <dl className="facts">
          {p.facts.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </header>
      <div className="story wrap">
        <div className="screen" aria-hidden="true">
          <div className="screen-in">
            {p.steps.map((s, i) => (
              <div
                key={s.title}
                className={`frame ${s.shot.fit === "phone" ? "is-phone" : ""}`}
                data-frame={i}
                data-tall={s.shot.h / s.shot.w > 1 && !s.shot.fit ? (1 - 0.625 / (s.shot.h / s.shot.w)) * 100 : undefined}
              >
                <Picture s={{ ...s.shot, alt: "" }} sizes="(min-width: 1000px) 58vw, 1px" />
              </div>
            ))}
          </div>
        </div>
        <div className="steps">
          {p.steps.map((s) => (
            <section key={s.title} className="step">
              <figure dir="rtl" className={`inline-shot ${s.shot.fit === "phone" ? "is-phone" : s.shot.h < s.shot.w ? "is-wide" : ""}`}>
                <Picture s={s.shot} sizes="140vw" />
              </figure>
              <h4>{s.title}</h4>
              <p>{s.body}</p>
              {s.points && <ul>{s.points.map((x) => <li key={x}>{x}</li>)}</ul>}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}

export function Portfolio({ c }: { c: Content }) {
  return (
    <>
      <a className="skip" href="#main">{c.skip}</a>
      <nav className="bar" aria-label={c.lang === "ar" ? "أقسام الصفحة" : "Page sections"}>
        <a href="#about">{c.nav.about}</a>
        <a href="#projects">{c.nav.projects}</a>
        <a href="#services">{c.nav.services}</a>
        <a href="#contact">{c.nav.contact}</a>
        <LangSwitch lang={c.lang} label={c.switchLabel} />
        <i className="bar-progress" aria-hidden="true" />
      </nav>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-pin">
            <Lattice id="lat-hero" />
            <div className="hero-in wrap">
              <div className="hero-text">
                <h1 className="display">{c.hero.name}</h1>
                <p className="hero-line">{c.hero.line}</p>
                <ol className="layers">
                  {c.hero.layers.map((l) => (
                    <li key={l.tag}><b dir="ltr">{l.tag}</b><span>{l.what}</span></li>
                  ))}
                </ol>
                <div className="actions">
                  <a className="btn btn-sun" href="#contact">{c.hero.cta}</a>
                  <a className="btn btn-line" href="#projects">{c.hero.ctaWork}</a>
                </div>
              </div>
              <Stage c={c} />
            </div>
          </div>
        </section>

        <section className="about" id="about">
          <div className="about-in wrap">
            <div className="window">
              <a className="recess" href="/work/certificate.webp" target="_blank" rel="noopener" aria-label={c.about.certOpen}>
                <img src="/work/certificate.webp" srcSet="/work/certificate-640.webp 640w, /work/certificate.webp 1400w" sizes="(min-width: 1000px) 48vw, 92vw" width={1400} height={988} alt={c.about.certAlt} loading="lazy" decoding="async" />
              </a>
              <div className="shutter shutter-l" aria-hidden="true"><Lattice id="lat-l" /></div>
              <div className="shutter shutter-r" aria-hidden="true"><Lattice id="lat-r" /></div>
            </div>
            <div className="about-text">
              <h2 className="display">{c.about.title}</h2>
              <p className="lead">{c.about.lead}</p>
              {c.about.blocks.map((b) => (
                <div key={b.title} className="about-block">
                  <h3>{b.title}</h3>
                  <p>{b.body}</p>
                  {b.points && <ul>{b.points.map((x) => <li key={x}>{x}</li>)}</ul>}
                </div>
              ))}
            </div>
          </div>
          <div className="skills wrap">
            <h3>{c.about.skillsTitle}</h3>
            <ul className="skill-words display">
              {SKILLS.map((s) => <li key={s}>{s}</li>)}
              <li className="learning">Node.js <small dir={c.dir}>{c.about.learning}</small></li>
            </ul>
          </div>
        </section>

        <section className="projects" id="projects">
          <div className="projects-head wrap">
            <h2 className="display">{c.projects.title}</h2>
            <p className="lead">{c.projects.lead}</p>
          </div>
          {c.projects.list.map((p) => <ProjectChapter key={p.id} p={p} />)}
        </section>

        <section className="services" id="services">
          <Teeth />
          <div className="wrap">
            <h2 className="display">{c.services.title}</h2>
            <p className="lead">{c.services.lead}</p>
            <ul className="service-list">
              {c.services.list.map((s, i) => (
                <li key={s.title} className="service" style={{ "--i": i } as CSSProperties}>
                  <ServiceArt kind={s.art} />
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  <a href={s.href}>{s.proof}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="contact" id="contact">
          <Teeth />
          <div className="wrap">
            <h2 className="display">{c.contact.title}</h2>
            <p className="lead">{c.contact.lead}</p>
            <dl className="reach">
              <div>
                <dt>{c.contact.email}</dt>
                <dd><a href={mail(c.contact.subject)} dir="ltr">{EMAIL}</a></dd>
              </div>
              <div>
                <dt>{c.contact.phone}</dt>
                <dd><a href={PHONE_LINK} dir="ltr">{PHONE}</a></dd>
              </div>
            </dl>
            <div className="actions">
              <a className="btn btn-sun" href={mail(c.contact.subject)}>{c.contact.start}</a>
              <a className="btn btn-line" href={PHONE_LINK}>{c.contact.call}</a>
              <CopyEmail email={EMAIL} copy={c.contact.copy} copied={c.contact.copied} />
              <a className="btn btn-line" href={GITHUB} target="_blank" rel="me noopener">{c.contact.github}</a>
            </div>
          </div>
        </section>
      </main>
      <Motion />
    </>
  );
}
