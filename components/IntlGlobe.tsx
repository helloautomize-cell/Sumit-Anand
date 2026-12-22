"use client";
import { useEffect, useRef } from "react";
import { intlRoutes } from "@/lib/intl";

// Real 3D-looking globe drawn with d3-geo on canvas from Natural Earth data (world-atlas, ISC).
// India is filled with its true outline; flights from the USA, the UK and Uzbekistan follow
// great-circle routes into Gurugram, spaced so no two planes arrive together.
// The globe sways gently and can be dragged. Reduced motion: one still frame.

type LL = [number, number];
const DEST: LL = [77.03, 28.45]; // Gurugram
const GAP = 2.6; // seconds between two landings in Gurugram (any route)
const SPEED = 0.12; // seconds per degree flown, the same for every plane

const PLANE = "M12 0 L-1 -2.2 L-6 -10 L-9 -10 L-5.5 -2.2 L-10 -2.2 L-12.5 -6 L-14.5 -6 L-12.5 0 L-14.5 6 L-12.5 6 L-10 2.2 L-5.5 2.2 L-9 10 L-6 10 L-1 2.2 Z";

export default function IntlGlobe() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let alive = true;
    let cleanup = () => {};
    (async () => {
      const [{ geoOrthographic, geoPath, geoGraticule10, geoInterpolate, geoDistance }, { geo }] = await Promise.all([import("d3-geo"), import("@/lib/globe-geo")]);
      if (!alive || !ref.current) return;
      const cv = ref.current;
      const ctx = cv.getContext("2d")!;
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const fontBody = getComputedStyle(document.body).fontFamily;
      const fontDisplay = getComputedStyle(document.documentElement).getPropertyValue("--display") || "Georgia, serif";
      const plane = new Path2D(PLANE);
      const proj = geoOrthographic().clipAngle(90).precision(0.4);
      const path = geoPath(proj, ctx);
      const grat = geoGraticule10();
      const india = geo.hi.find((h) => h.role === "india")!;
      const origins = geo.hi.filter((h) => h.role === "origin");
      const routes = intlRoutes.map((r, i) => ({ ...r, at: geoInterpolate(r.from, DEST), line: { type: "LineString", coordinates: [r.from, DEST] }, dur: (geoDistance(r.from, DEST) * 180 / Math.PI) * SPEED, offset: i * GAP }));
      const every = GAP * routes.length; // each route lands once per cycle, routes take turns
      // progress (0..1) of every plane in the air on a route at time t
      const inAir = (r: (typeof routes)[number], t: number) => {
        const since = (((t - r.offset) % every) + every) % every; // time since this route's last landing
        const out: number[] = [];
        for (let tta = every - since; tta <= r.dur; tta += every) out.push(1 - tta / r.dur);
        return out;
      };

      let W = 0, H = 0, dpr = 1, R = 0, cx = 0, cy = 0;
      const size = () => {
        dpr = Math.min(2, window.devicePixelRatio || 1);
        W = cv.clientWidth; H = cv.clientHeight;
        cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
        const narrow = W < 700;
        R = narrow ? Math.min(W * 0.6, H * 0.6) : Math.min(H * 0.56, W * 0.34);
        cx = W * 0.5; cy = narrow ? H * 0.56 : H * 0.57;
        proj.scale(R).translate([cx, cy]);
      };
      size();

      // view: centred near India, swaying; dragging adds an offset that eases back
      let lam = 58, phi = 18, dragX = 0, dragY = 0;

      const draw = (t: number) => {
        proj.rotate([-(lam + dragX), -(phi + dragY)]);
        const center: LL = [lam + dragX, phi + dragY];
        const vis = (p: LL) => geoDistance(p, center) < Math.PI / 2 - 0.03;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);

        // atmosphere
        const atm = ctx.createRadialGradient(cx, cy, R * 0.96, cx, cy, R * 1.18);
        atm.addColorStop(0, "rgba(231,193,33,.20)"); atm.addColorStop(1, "rgba(231,193,33,0)");
        ctx.fillStyle = atm; ctx.beginPath(); ctx.arc(cx, cy, R * 1.18, 0, 7); ctx.fill();

        // ocean
        const sea = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.45, R * 0.1, cx, cy, R);
        sea.addColorStop(0, "#263040"); sea.addColorStop(0.55, "#161C26"); sea.addColorStop(1, "#0B0E13");
        ctx.beginPath(); path({ type: "Sphere" }); ctx.fillStyle = sea; ctx.fill();

        ctx.beginPath(); path(grat); ctx.strokeStyle = "rgba(255,255,255,.045)"; ctx.lineWidth = 0.7; ctx.stroke();

        // land and borders
        ctx.beginPath(); path(geo.land as never); ctx.fillStyle = "#2A3240"; ctx.fill();
        ctx.beginPath(); path(geo.borders as never); ctx.strokeStyle = "rgba(255,255,255,.10)"; ctx.lineWidth = 0.6; ctx.stroke();

        // origin countries
        for (const o of origins) {
          ctx.beginPath(); path(o.g as never);
          ctx.fillStyle = "rgba(231,193,33,.30)"; ctx.fill();
          ctx.strokeStyle = "rgba(240,210,76,.55)"; ctx.lineWidth = 1; ctx.stroke();
        }

        // India, true outline, glowing
        ctx.save();
        ctx.shadowColor = "rgba(231,193,33,.65)"; ctx.shadowBlur = 24;
        ctx.beginPath(); path(india.g as never);
        const ig = ctx.createLinearGradient(cx, cy - R * 0.3, cx + R * 0.4, cy + R * 0.4);
        ig.addColorStop(0, "#F3D354"); ig.addColorStop(1, "#D9A900");
        ctx.fillStyle = ig; ctx.fill();
        ctx.restore();
        ctx.beginPath(); path(india.g as never); ctx.strokeStyle = "#FBE7A0"; ctx.lineWidth = 1.1; ctx.stroke();

        // light and edge shading on top
        const shade = ctx.createRadialGradient(cx - R * 0.4, cy - R * 0.5, R * 0.05, cx, cy, R * 1.02);
        shade.addColorStop(0, "rgba(255,255,255,.10)"); shade.addColorStop(0.5, "rgba(255,255,255,0)"); shade.addColorStop(1, "rgba(0,0,0,.55)");
        ctx.beginPath(); path({ type: "Sphere" }); ctx.fillStyle = shade; ctx.fill();
        ctx.strokeStyle = "rgba(231,193,33,.35)"; ctx.lineWidth = 1; ctx.stroke();

        // neighbour labels
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.font = `italic 500 ${Math.max(10, R / 26)}px ${fontDisplay}`;
        ctx.fillStyle = "rgba(255,255,255,.42)";
        for (const l of geo.labels) {
          if (!vis(l.at as LL)) continue;
          const p = proj(l.at as LL); if (p) ctx.fillText(l.name, p[0], p[1]);
        }
        ctx.font = `600 ${Math.max(11, R / 24)}px ${fontBody}`;
        for (const r of routes) {
          const p = proj(r.from);
          if (!p || !vis(r.from)) continue;
          ctx.fillStyle = "#F0D24C"; ctx.beginPath(); ctx.arc(p[0], p[1], 3.5, 0, 7); ctx.fill();
          ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.fillText(r.label, p[0], p[1] - 14);
        }

        // routes: faint dashed great circles
        ctx.setLineDash([2, 6]); ctx.lineWidth = 1.2; ctx.strokeStyle = "rgba(240,210,76,.40)";
        for (const r of routes) { ctx.beginPath(); path(r.line as never); ctx.stroke(); }
        ctx.setLineDash([]);

        // planes with short trails
        const scale = Math.max(0.65, R / 300);
        for (const r of routes) {
          for (const u0 of reduce ? [0.6] : inAir(r, t)) {
            const u = u0;
            const pos = r.at(u) as LL;
            if (!vis(pos)) continue;
            const fade = Math.min(1, u / 0.06, (1 - u) / 0.08);
            // trail
            for (let s = 1; s <= 10; s++) {
              const a = Math.max(0, u - s * 0.006), b = Math.max(0, u - (s - 1) * 0.006);
              const pa = proj(r.at(a) as LL), pb = proj(r.at(b) as LL);
              if (!pa || !pb || !vis(r.at(a) as LL)) continue;
              ctx.strokeStyle = `rgba(240,210,76,${0.55 * fade * (1 - s / 10)})`; ctx.lineWidth = 2;
              ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); ctx.stroke();
            }
            const p = proj(pos)!, q = proj(r.at(Math.min(1, u + 0.004)) as LL)!;
            ctx.save(); ctx.globalAlpha = fade;
            ctx.translate(p[0], p[1]); ctx.rotate(Math.atan2(q[1] - p[1], q[0] - p[0])); ctx.scale(scale, scale);
            ctx.shadowColor = "rgba(0,0,0,.6)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3;
            ctx.fillStyle = "#FFFFFF"; ctx.fill(plane);
            ctx.restore();
          }
        }

        // Gurugram marker
        const d = proj(DEST)!;
        const pulse = reduce ? 0.4 : (t * 0.6) % 1;
        ctx.strokeStyle = `rgba(255,255,255,${0.7 * (1 - pulse)})`; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(d[0], d[1], 6 + pulse * 22, 0, 7); ctx.stroke();
        ctx.fillStyle = "#101114"; ctx.strokeStyle = "#fff"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(d[0], d[1], 5, 0, 7); ctx.fill(); ctx.stroke();
        ctx.textAlign = "left";
        ctx.font = `italic 600 ${Math.max(16, R / 13)}px ${fontDisplay}`; ctx.fillStyle = "#101114";
        ctx.fillText("India", d[0] - R * 0.05, d[1] + R * 0.17);
        ctx.font = `600 ${Math.max(10, R / 28)}px ${fontBody}`;
        const gw = ctx.measureText("Gurugram").width + 16, gh = Math.max(10, R / 28) + 10;
        ctx.fillStyle = "rgba(16,17,20,.82)"; ctx.beginPath(); ctx.roundRect(d[0] - gw - 10, d[1] - gh / 2, gw, gh, gh / 2); ctx.fill();
        ctx.fillStyle = "#FFFFFF"; ctx.textAlign = "center"; ctx.fillText("Gurugram", d[0] - gw / 2 - 10, d[1] + 0.5);
      };

      let raf = 0, seen = false, clock = 0, prev = 0;
      const loop = (now: number) => {
        raf = requestAnimationFrame(loop);
        if (prev && now - prev < 30) return;
        const dt = Math.min(0.06, (now - (prev || now)) / 1000); prev = now;
        clock += dt;
        lam = 58 + Math.sin(clock / 9) * 12;
        if (!dragging) { dragX *= 0.96; dragY *= 0.96; }
        draw(clock);
      };
      const start = () => { if (!raf && !reduce) { prev = 0; raf = requestAnimationFrame(loop); } };
      const stop = () => { cancelAnimationFrame(raf); raf = 0; };

      // drag to turn
      let dragging = false, sx = 0, sy = 0, ox = 0, oy = 0;
      const down = (e: PointerEvent) => { dragging = true; sx = e.clientX; sy = e.clientY; ox = dragX; oy = dragY; cv.setPointerCapture(e.pointerId); };
      const move = (e: PointerEvent) => {
        if (!dragging) return;
        dragX = ox - ((e.clientX - sx) / R) * 57; dragY = Math.max(-30, Math.min(30, oy + ((e.clientY - sy) / R) * 57));
        if (reduce) draw(0);
      };
      const up = () => { dragging = false; };
      cv.addEventListener("pointerdown", down); cv.addEventListener("pointermove", move);
      cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);

      draw(3);
      const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !document.hidden) start(); else stop(); }, { rootMargin: "120px" });
      io.observe(cv);
      const onVis = () => (document.hidden || !seen ? stop() : start());
      document.addEventListener("visibilitychange", onVis);
      const ro = new ResizeObserver(() => { size(); if (!raf) draw(clock || 3); });
      ro.observe(cv);
      cleanup = () => {
        stop(); io.disconnect(); ro.disconnect(); document.removeEventListener("visibilitychange", onVis);
        cv.removeEventListener("pointerdown", down); cv.removeEventListener("pointermove", move);
        cv.removeEventListener("pointerup", up); cv.removeEventListener("pointercancel", up);
      };
    })();
    return () => { alive = false; cleanup(); };
  }, []);

  return <canvas ref={ref} className="ixw-canvas" aria-hidden="true" />;
}
