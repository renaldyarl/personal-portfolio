import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import {
  bio,
  gauges,
  navLinks,
  projects,
  site,
  skillGroups,
  socials,
  stats,
} from "@/lib/site";
import { GithubCalendar } from "@/components/github-calendar";

// Helper custom-property --rd (delay reveal) lewat style.
const rd = (delay: string) => ({ "--rd": delay }) as CSSProperties;

// Render markdown **bold** ringan jadi <b> (dipakai di lead bio).
function emphasize(text: string): ReactNode[] {
  return text.split("**").map((part, i) =>
    i % 2 === 1 ? <b key={i}>{part}</b> : <span key={i}>{part}</span>,
  );
}

const firstName = site.name.split(" ")[0];

/**
 * Empat section scroll (About / Skills / Projects / Contact) + side rail.
 * Markup statik (server component); animasi scroll/scroll-spy/count-up
 * di-wire oleh <ScrollFX/> (client). Class memakai nama global (lihat
 * globals.css) supaya hook JS .r/.in/[data-count] bisa ditarget.
 */
export function Sections() {
  return (
    <>
      {/* 01 / ABOUT */}
      <section className="section s-cream" id="about">
        <span className="ghost gl">PROFILE</span>
        <div className="wrap">
          <header className="shead">
            <div className="stag r">
              <span className="n">01</span>
              <span>Profile</span>
            </div>
            <h2 className="stitle r" style={rd(".07s")}>
              WHO IS
              <br />
              <span className="o">{firstName.toUpperCase()}?</span>
            </h2>
          </header>
          <div className="about-grid">
            <div className="bio r" style={rd(".13s")}>
              <p className="lead-line">{emphasize(bio.lead)}</p>
              {bio.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="statgrid">
              {stats.map((s, i) => (
                <div className="stat r" key={s.cap} style={rd(`${0.16 + i * 0.06}s`)}>
                  <span
                    className="big"
                    {...(s.count !== undefined
                      ? { "data-count": s.count, "data-suffix": s.suffix ?? "" }
                      : {})}
                  >
                    {s.big}
                  </span>
                  <span className="cap">{s.cap}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="r gh-cal-wrap" style={rd(".28s")}>
            <GithubCalendar username={site.github} />
          </div>
        </div>
      </section>

      {/* 02 / SKILLS */}
      <section className="section s-black" id="skills">
        <span className="ghost gr">ARSENAL</span>
        <div className="wrap">
          <header className="shead">
            <div className="stag r">
              <span className="n">02</span>
              <span>Arsenal</span>
            </div>
            <h2 className="stitle r" style={rd(".07s")}>
              SKILLS &amp; <span className="o">STACK</span>
            </h2>
          </header>
          <div className="skills-grid">
            {skillGroups.map((group, i) => (
              <div className="skillcat r" key={group.title} style={rd(`${0.1 + i * 0.08}s`)}>
                <h3>{group.title}</h3>
                <div className="chips">
                  {group.chips.map((chip) => (
                    <span className="chip" key={chip}>
                      <span>{chip}</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="gauges">
            {gauges.map((g, i) => (
              <div className="gauge r" key={g.name} style={rd(`${0.1 + i * 0.06}s`)}>
                <div className="row">
                  <span className="nm">{g.name}</span>
                  <span className="ex">EXP {g.exp}</span>
                </div>
                <div className="track">
                  <div className="fill" style={{ "--v": `${g.exp}%` } as CSSProperties} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 / PROJECTS */}
      <section className="section s-cream" id="projects">
        <span className="ghost gl">CASE FILES</span>
        <div className="wrap">
          <header className="shead">
            <div className="stag r">
              <span className="n">03</span>
              <span>Case Files</span>
            </div>
            <h2 className="stitle r" style={rd(".07s")}>
              SELECTED <span className="o">WORK</span>
            </h2>
          </header>
          <div className="proj-grid">
            {projects.map((p, i) => (
              <article className="pcard r" key={p.num} style={rd(`${0.06 + i * 0.1}s`)}>
                <div className="shot">
                  <span className="pnum">
                    <span>{p.num}</span>
                  </span>
                  {p.image ? (
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      sizes="(max-width: 900px) 460px, 33vw"
                      style={{ objectFit: "cover", filter: "grayscale(0.3) contrast(1.05)" }}
                    />
                  ) : (
                    <div className="slot">Project Shot</div>
                  )}
                </div>
                <div className="body">
                  <h3 className="ptitle">{p.title}</h3>
                  <p className="pblurb">{p.blurb}</p>
                  <div className="ptags">
                    {p.tags.map((t) => (
                      <span className="ptag" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="plinks">
                    {p.href !== "#" && (
                      <a className="open" href={p.href} target="_blank" rel="noopener noreferrer">
                        Live Page &#8599;
                      </a>
                    )}
                    {p.repoFront && (
                      <a className="repo" href={p.repoFront} target="_blank" rel="noopener noreferrer">
                        Frontend &#8599;
                      </a>
                    )}
                    {p.repoBack && (
                      <a className="repo" href={p.repoBack} target="_blank" rel="noopener noreferrer">
                        Backend &#8599;
                      </a>
                    )}
                    {p.href === "#" && !p.repoFront && !p.repoBack && (
                      <span className="open" style={{ opacity: 0.35, cursor: "default" }}>
                        Coming Soon
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 04 / CONTACT */}
      <section className="section s-black" id="contact">
        <span className="ghost gr">CONTACT</span>
        <div className="wrap">
          <header className="shead">
            <div className="stag r">
              <span className="n">04</span>
              <span>Contact</span>
            </div>
            <h2 className="stitle r" style={rd(".07s")}>
              LET&rsquo;S BUILD
              <br />
              SOMETHING <span className="o">LOUD.</span>
            </h2>
          </header>
          <div className="contact-grid">
            <div className="r" style={rd(".12s")}>
              <div className="c-avail">
                <span className="dot" />
                Open to freelance &amp; full-time &middot; {site.location.split(",")[0]} / Remote
              </div>
              <br />
              <a className="c-mail" href={`mailto:${site.email}`}>
                <span>{site.email}</span>
              </a>
            </div>
            <nav className="c-socials r" style={rd(".18s")} aria-label="Social links">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label} <span className="ar">&#8599;</span>
                </a>
              ))}
            </nav>
          </div>
          <div className="foot r" style={rd(".05s")}>
            <span>&copy; 2026 {site.name}</span>
            <span>Designed &amp; built from scratch &mdash; {site.location.split(",")[0]}, ID</span>
          </div>
        </div>
      </section>

      {/* fixed scroll rail — Home di-prepend supaya bisa balik ke atas */}
      <nav className="sidenav" aria-label="Section navigation">
        {[{ href: "#home", label: "Home" }, ...navLinks].map((link) => (
          <a key={link.href} href={link.href} data-target={link.href.replace("#", "")}>
            <span className="txt">{link.label}</span>
            <span className="dot" />
          </a>
        ))}
      </nav>
    </>
  );
}
