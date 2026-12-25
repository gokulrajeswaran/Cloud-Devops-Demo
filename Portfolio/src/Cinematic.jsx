import { useEffect } from 'react';
import Lenis from 'lenis';

// Global cinematic layer: inertial scrolling, scroll-linked parallax,
// scroll progress bar and a soft cursor spotlight.
export default function Cinematic() {
  // Custom cursor: a precise dot with a trailing ring (fine pointers only)
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    document.documentElement.classList.add('has-cursor');
    let x = -100, y = -100, rx = -100, ry = -100, raf;
    const move = (e) => {
      x = e.clientX; y = e.clientY;
      dot.style.transform = `translate(${x}px, ${y}px)`;
      const hot = e.target.closest?.('a, button, [role="button"], input, textarea, select, label, .cursor-pointer');
      ring.classList.toggle('is-hot', !!hot);
      dot.classList.toggle('is-hot', !!hot);
    };
    const down = () => ring.classList.add('is-down');
    const up = () => ring.classList.remove('is-down');
    const leave = () => { dot.style.opacity = 0; ring.style.opacity = 0; };
    const enter = () => { dot.style.opacity = 1; ring.style.opacity = 1; };
    const loop = () => {
      rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
      ring.style.transform = `translate(${rx}px, ${ry}px)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    document.addEventListener('mouseleave', leave);
    document.addEventListener('mouseenter', enter);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      document.removeEventListener('mouseleave', leave);
      document.removeEventListener('mouseenter', enter);
    };
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const lenis = new Lenis({ duration: 1.25, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
    window.__lenis = lenis;

    // Parallax targets: [selector, kind, speed]. `translate` is used (not `transform`)
    // so it never clashes with AOS or hover transforms.
    const targets = [];
    const add = (sel, kind, speed) =>
      document.querySelectorAll(sel).forEach((el, i) => targets.push({ el, kind, speed: kind === 'x' && i % 2 ? -speed : speed }));
    const collect = () => {
      targets.length = 0;
      add('section .select-none.pointer-events-none', 'x', 0.16);
      add('section h1, section h2', 'y', -0.05);
      document.querySelectorAll('[data-parallax]').forEach((el) => targets.push({ el, kind: 'y', speed: parseFloat(el.dataset.parallax) }));
    };
    collect();
    const t = setTimeout(collect, 1200); // pick up late-mounted content

    const bar = document.getElementById('scroll-progress');
    const glow = document.getElementById('cursor-glow');
    let mx = innerWidth / 2, my = innerHeight / 2, gx = mx, gy = my, raf;

    const frame = () => {
      const vh = innerHeight;
      for (const { el, kind, speed } of targets) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) continue;
        const d = r.top + r.height / 2 - vh / 2;
        el.style.translate = kind === 'x' ? `${(d * speed).toFixed(1)}px ${(d * 0.06).toFixed(1)}px` : `0 ${(d * speed).toFixed(1)}px`;
      }
      const max = document.documentElement.scrollHeight - vh;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      gx += (mx - gx) * 0.12; gy += (my - gy) * 0.12;
      if (glow) glow.style.transform = `translate(${gx - 300}px, ${gy - 300}px)`;
      raf = requestAnimationFrame(frame);
    };
    const onMove = (e) => { mx = e.clientX; my = e.clientY; };
    window.addEventListener('pointermove', onMove);
    const tick = (time) => { lenis.raf(time); requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
    raf = requestAnimationFrame(frame);

    return () => {
      clearTimeout(t); cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      lenis.destroy(); delete window.__lenis;
    };
  }, []);

  return (
    <>
      <div id="scroll-progress" />
      <div id="cursor-glow" />
      <div id="cursor-ring"><span /></div>
      <div id="cursor-dot" />
      <div className="grain" />
    </>
  );
}
