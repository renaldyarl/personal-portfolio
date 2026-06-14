import type { CSSProperties } from "react";
import Image from "next/image";
import { navLinks, site, socials } from "@/lib/site";
import styles from "./hero.module.css";

const github = socials.find((s) => s.label === "GitHub")?.href ?? "#";
const linkedin = socials.find((s) => s.label === "LinkedIn")?.href ?? "#";

// Nama dipecah: baris-1 solid + offset shadow, baris-2 outline.
const [firstName, ...rest] = site.name.split(" ");
const lastName = rest.join(" ") || firstName;

// Helper biar bisa pasang custom property --d (delay reveal) lewat style.
const d = (delay: string) => ({ "--d": delay }) as CSSProperties;

export function Hero() {
  return (
    <main className={styles.hero} id="home">
      {/* ---- background layers ---- */}
      <div className={styles.bgRed} aria-hidden="true" />
      <div className={styles.panelBw} aria-hidden="true" />
      <div className={styles.redWedge} aria-hidden="true" />
      <div className={`${styles.tex} ${styles.texZig}`} aria-hidden="true" />
      <div className={`${styles.tex} ${styles.texStripes}`} aria-hidden="true" />
      <div className={`${styles.tex} ${styles.texHalf}`} aria-hidden="true" />
      <div className={`${styles.bignum} ${styles.reveal}`} style={d(".5s")} aria-hidden="true">
        01<b>01</b>
      </div>
      <div className={styles.bgGrain} aria-hidden="true" />

      {/* ---- detail chrome ---- */}
      <div className={`${styles.crosshair} ${styles.reveal}`} style={d(".85s")} aria-hidden="true">
        <span className={styles.ring} />
      </div>
      <div className={`${styles.barcode} ${styles.reveal}`} style={d(".9s")} aria-hidden="true">
        <span className={styles.code}>RA-2026-FSD</span>
      </div>
      <div className={`${styles.rec} ${styles.reveal}`} style={d(".9s")} aria-hidden="true">
        <span className={styles.blip} />
        REC &middot; ONLINE
      </div>
      <div className={styles.edgeStrip} aria-hidden="true">
        Portfolio // 2026 // Bandung ID // Full-Stack Dev
      </div>
      <span className={`${styles.star} ${styles.sRed} ${styles.s1} ${styles.reveal}`} style={d(".7s")} aria-hidden="true" />
      <span className={`${styles.star} ${styles.s2} ${styles.reveal}`} style={d(".78s")} aria-hidden="true" />
      <span className={`${styles.star} ${styles.s3} ${styles.reveal}`} style={d(".66s")} aria-hidden="true" />
      <span className={`${styles.star} ${styles.sRed} ${styles.s4} ${styles.reveal}`} style={d(".82s")} aria-hidden="true" />
      <span className={`${styles.star} ${styles.sBlk} ${styles.s5} ${styles.reveal}`} style={d(".74s")} aria-hidden="true" />
      <span className={`${styles.star} ${styles.s6} ${styles.reveal}`} style={d(".88s")} aria-hidden="true" />

      <div className={styles.stage}>
        {/* ---- top bar ---- */}
        <header className={styles.topbar}>
          <a className={`${styles.brand} ${styles.reveal}`} href="#home" style={d(".5s")}>
            <span className={styles.mono}>
              <span>{firstName.slice(0, 2).toUpperCase()}</span>
            </span>
            {firstName.toUpperCase()}
          </a>
          <div className={`${styles.menutag} ${styles.reveal}`} style={d(".55s")} aria-hidden="true">
            <span className={styles.t1}>MENU: MAIN</span>
            <span className={styles.t2}>SELECT A SECTION</span>
          </div>
        </header>

        {/* ---- body ---- */}
        <section className={styles.bodyGrid}>
          {/* LEFT: identity + ransom menu */}
          <div className={styles.lead}>
            <div className={`${styles.eyebrow} ${styles.reveal}`} style={d(".2s")}>
              <span>
                Portfolio &rsquo;26 &nbsp;<b>{"//"}</b>&nbsp; {site.location.split(",")[0]}, ID
              </span>
            </div>

            <h1 className={styles.name}>
              <span className={`${styles.w1} ${styles.reveal}`} style={d(".26s")}>
                {firstName.toUpperCase()}
              </span>
              <span
                className={`${styles.w2} ${styles.reveal}`}
                style={d(".34s")}
                data-text={lastName.toUpperCase()}
              >
                {lastName.toUpperCase()}
              </span>
            </h1>

            <div className={`${styles.rolebar} ${styles.reveal}`} style={d(".46s")}>
              <span>{site.role}</span>
            </div>

            <nav className={styles.menu} aria-label="Navigasi utama">
              {navLinks.map((link, i) => (
                <a
                  key={link.href}
                  href={link.href}
                  data-target={link.href.replace("#", "")}
                  className={`${styles.menuItem} ${styles.reveal}`}
                  style={d(`${0.5 + i * 0.06}s`)}
                >
                  <span className={styles.idx}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={styles.lbl + " " + styles.cut} data-t={link.label.toUpperCase()}>
                    {link.label}
                  </span>
                </a>
              ))}
            </nav>

            <div className={`${styles.undermenu} ${styles.reveal}`} style={d(".82s")}>
              <span className={styles.loc}>
                <span className={styles.dot} />
                Open to Work
              </span>
              <a href={github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href={linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href="#contact">Email</a>
            </div>
          </div>

          {/* RIGHT: character */}
          <div className={`${styles.character} ${styles.reveal}`} style={d(".44s")}>
            <div className={styles.photoWrap}>
              <div className={styles.photoBurst} />
              <div className={styles.imageSlot}>
                <Image
                  src="/avatar.png"
                  alt={site.name}
                  fill
                  style={{ objectFit: "cover", filter: "grayscale(1) contrast(1.08)" }}
                  priority
                />
              </div>
              <div className={styles.tagCorner}>
                <div className={styles.t1}>PLAYER 01</div>
                <div className={styles.t2}>FULL-STACK</div>
              </div>
            </div>
            <div className={`${styles.bubble} ${styles.bLook}`} style={d(".7s")}>
              Don&rsquo;t Ship
              <br />
              Without Tests
            </div>
            <div className={`${styles.bubble} ${styles.bLove}`} style={d(".78s")}>
              I &#9829; <span className={styles.hl}>Clean Code</span>
            </div>
            <div className={`${styles.bubble} ${styles.bOpen}`} style={d(".86s")}>
              Caffeine In,
              <br />
              Code Out
            </div>
          </div>
        </section>
      </div>

      {/* big angled word near split */}
      <div className={`${styles.command} ${styles.reveal}`} style={d(".6s")} aria-hidden="true">
        BUILD
        <span className={styles.sub}>FROM IDEA TO SHIP &#8599;</span>
      </div>

      {/* chrome */}
      <div className={`${styles.pageno} ${styles.reveal}`} style={d(".9s")} aria-hidden="true">
        <span className={styles.bar} />
        MAIN / 01
      </div>
      <div className={`${styles.hints} ${styles.reveal}`} style={d(".9s")}>
        <a className={styles.hint} href="#contact">
          <span className={styles.key}>C</span> Contact
        </a>
        <a className={styles.hint} href="#about">
          <span className={styles.key}>&#8595;</span> Scroll
        </a>
      </div>
      <div className={styles.scanlines} aria-hidden="true" />
    </main>
  );
}
