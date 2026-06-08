"use client";

import { useEffect } from "react";

/**
 * Wiring interaksi scroll one-page (di-port dari prototype Portfolio.html):
 * - section-lock (snap) — default on, di-gate ke desktop via media query
 * - reveal-on-scroll untuk elemen .r (IntersectionObserver + fallback rect)
 * - count-up angka stat & isi gauge EXP saat masuk view
 * - scroll-spy menyalakan item side rail + memunculkan rail setelah hero
 *
 * Base state CSS sudah "fail open" (konten tampil tanpa JS / reduced-motion),
 * jadi komponen ini murni progressive enhancement.
 */
export function ScrollFX() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const body = document.body;
    const html = document.documentElement;

    // Home = landing default. Saat user masuk tanpa hash tujuan, pastikan
    // mendarat di atas (hero), bukan ter-scroll ke section — sekaligus matikan
    // scroll-restoration browser yang bisa menaruh posisi awal di tengah halaman.
    if (!window.location.hash) {
      if ("scrollRestoration" in history) history.scrollRestoration = "manual";
      window.scrollTo(0, 0);
    }

    // Section lock default aktif; CSS membatasi efeknya ke desktop tinggi.
    // Diaktifkan setelah posisi ter-anchor di Home supaya engine snap mandatory
    // tidak "loncat" ke snap point berikutnya saat load.
    const armSnap = requestAnimationFrame(() => html.classList.add("snap"));

    const sections = Array.from(document.querySelectorAll<HTMLElement>(".section[id]"));
    const rail = Array.from(document.querySelectorAll<HTMLAnchorElement>(".sidenav a[data-target]"));

    // Hero (#home) ikut di-spy supaya rail "Home" menyala saat di atas.
    const heroMain = document.querySelector<HTMLElement>("main#home");
    const spyTargets = heroMain ? [heroMain, ...sections] : sections;

    const setActive = (id: string) =>
      rail.forEach((a) => a.classList.toggle("active", a.getAttribute("data-target") === id));

    function countUp(el: HTMLElement) {
      if (el.dataset.done) return;
      el.dataset.done = "1";
      const target = parseFloat(el.getAttribute("data-count") || "0");
      const suf = el.getAttribute("data-suffix") || "";
      const dur = 1000;
      let t0: number | null = null;
      function step(ts: number) {
        if (t0 === null) t0 = ts;
        const p = Math.min((ts - t0) / dur, 1);
        const e = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * e) + suf;
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = target + suf;
      }
      requestAnimationFrame(step);
    }

    // Sembunyikan elemen reveal hanya setelah JS hidup (fail open kalau tidak).
    body.classList.add("reveal-ready");

    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive((e.target as HTMLElement).id)),
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    spyTargets.forEach((s) => spy.observe(s));

    const revealEls = Array.from(document.querySelectorAll<HTMLElement>(".r"));
    function show(el: HTMLElement) {
      if (el.classList.contains("in")) return;
      el.classList.add("in");
      const c = el.querySelector<HTMLElement>("[data-count]");
      if (c) countUp(c);
    }
    function revealPass() {
      const vh = window.innerHeight || html.clientHeight;
      for (const el of revealEls) {
        if (el.classList.contains("in")) continue;
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.9 && r.bottom > vh * 0.04) show(el);
      }
    }

    // Primary: IntersectionObserver (agnostik scroll-container).
    const revIO = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            show(e.target as HTMLElement);
            revIO.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
    );
    revealEls.forEach((el) => revIO.observe(el));

    // Fallback: rect check saat scroll/resize.
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          revealPass();
          ticking = false;
        });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", revealPass);
    revealPass();
    const tid = window.setTimeout(revealPass, 80);

    // Munculkan rail begitu hero keluar dari tengah viewport.
    const railEl = document.querySelector(".sidenav");
    const hero = document.querySelector("main");
    let heroIO: IntersectionObserver | undefined;
    if (railEl && hero) {
      heroIO = new IntersectionObserver(
        (ent) => railEl.classList.toggle("show", !ent[0].isIntersecting),
        { threshold: 0, rootMargin: "-30% 0px 0px 0px" },
      );
      heroIO.observe(hero);
    }

    return () => {
      spy.disconnect();
      revIO.disconnect();
      heroIO?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", revealPass);
      window.clearTimeout(tid);
      cancelAnimationFrame(armSnap);
      html.classList.remove("snap");
      body.classList.remove("reveal-ready");
    };
  }, []);

  return null;
}
