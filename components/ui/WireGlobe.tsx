"use client";

import { geoDistance, geoGraticule10, geoOrthographic, geoPath, type GeoPermissibleObjects } from "d3-geo";
import { useEffect, useRef } from "react";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";

/** São Paulo em [longitude, latitude]. */
const HOME: [number, number] = [-46.6333, -23.5505];
const SUN = "#ffbc00";
const EMBER = "#ff7f1a";

/**
 * Globo de arame desenhado em canvas (inspirado no "contact with globe"), nas cores do site:
 * contornos dos países e meridianos na cor da tinta, São Paulo marcado com um ponto cor de sol
 * pulsando. Gira devagar, pode ser arrastado, só anima quando está na tela e fica parado,
 * com São Paulo de frente, para quem pede "reduzir movimento".
 * O mapa (world-atlas 110m) vem empacotado no próprio site, sem depender de CDN.
 */
export function WireGlobe({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let land: GeoPermissibleObjects | null = null;
    let cancelled = false;
    let raf = 0;
    let visible = false;
    let size = 0;
    let dpr = 1;
    let ink = "#2b1e20";
    let inkAt = 0;
    // começa com São Paulo um pouco à direita do centro, inclinado para o hemisfério sul aparecer
    const rot = { lon: -HOME[0] - 35, lat: 18, vel: reduce ? 0 : 6 };
    const drag = { on: false, x: 0, y: 0, lastT: 0, vx: 0 };
    if (reduce) rot.lon = -HOME[0];

    const projection = geoOrthographic().clipAngle(90).precision(0.6);
    const path = geoPath(projection, ctx);
    const graticule = geoGraticule10();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = Math.max(1, Math.round(rect.width));
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      draw(performance.now());
    };

    function draw(now: number) {
      // tamanho ainda não medido (ou minúsculo): nada a desenhar
      if (size < 24) return;
      // a cor da tinta segue o tema (claro/escuro); relida de vez em quando, não a cada quadro
      if (now - inkAt > 500) {
        ink = getComputedStyle(canvas!).color || ink;
        inkAt = now;
      }
      const r = size / 2 - 2;
      projection.scale(r).translate([size / 2, size / 2]).rotate([rot.lon, -rot.lat]);
      const c = ctx!;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.clearRect(0, 0, size, size);

      // esfera: um leve brilho cor de sol por trás
      const glow = c.createRadialGradient(size * 0.38, size * 0.32, r * 0.1, size / 2, size / 2, r);
      glow.addColorStop(0, "rgba(255,188,0,0.16)");
      glow.addColorStop(1, "rgba(255,188,0,0.02)");
      c.beginPath();
      path({ type: "Sphere" });
      c.fillStyle = glow;
      c.fill();

      c.lineJoin = "round";
      c.strokeStyle = ink;

      c.beginPath();
      path(graticule);
      c.globalAlpha = 0.12;
      c.lineWidth = 0.6;
      c.stroke();

      if (land) {
        c.beginPath();
        path(land);
        c.globalAlpha = 0.6;
        c.lineWidth = 0.7;
        c.stroke();
      }

      c.beginPath();
      path({ type: "Sphere" });
      c.globalAlpha = 0.85;
      c.lineWidth = 1.2;
      c.stroke();
      c.globalAlpha = 1;

      // São Paulo: só aparece quando está no lado visível do globo
      const center: [number, number] = [-rot.lon, rot.lat];
      if (geoDistance(HOME, center) < Math.PI / 2 - 0.05) {
        const p = projection(HOME);
        if (p) {
          const pulse = reduce ? 0.4 : (now / 1600) % 1;
          c.beginPath();
          c.arc(p[0], p[1], 4 + pulse * 14, 0, Math.PI * 2);
          c.strokeStyle = EMBER;
          c.globalAlpha = (1 - pulse) * 0.7;
          c.lineWidth = 1.5;
          c.stroke();
          c.globalAlpha = 1;
          c.beginPath();
          c.arc(p[0], p[1], 4.5, 0, Math.PI * 2);
          c.fillStyle = SUN;
          c.fill();
          c.lineWidth = 1.5;
          c.strokeStyle = ink;
          c.stroke();
        }
      }
    }

    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!drag.on) {
        // depois de soltar, a inércia volta aos poucos para a rotação calma
        rot.vel += ((reduce ? 0 : 6) - rot.vel) * Math.min(1, dt * 1.5);
        rot.lon += rot.vel * dt;
      }
      draw(now);
      raf = visible && !document.hidden && (!reduce || drag.on) ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      if (!raf && visible && !document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const onDown = (event: PointerEvent) => {
      drag.on = true;
      drag.x = event.clientX;
      drag.y = event.clientY;
      drag.lastT = performance.now();
      canvas.setPointerCapture(event.pointerId);
      kick();
    };
    const onMove = (event: PointerEvent) => {
      if (!drag.on) return;
      const now = performance.now();
      const k = 180 / Math.max(1, size);
      const dx = (event.clientX - drag.x) * k;
      rot.lon += dx;
      rot.lat = Math.max(-60, Math.min(60, rot.lat + (event.clientY - drag.y) * k));
      rot.vel = dx / Math.max(0.008, (now - drag.lastT) / 1000);
      drag.x = event.clientX;
      drag.y = event.clientY;
      drag.lastT = now;
      if (reduce) draw(now);
    };
    const onUp = () => {
      drag.on = false;
      rot.vel = Math.max(-120, Math.min(120, rot.vel));
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) kick();
    });
    const ro = new ResizeObserver(resize);
    const onVis = () => kick();

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    document.addEventListener("visibilitychange", onVis);
    io.observe(canvas);
    ro.observe(canvas);

    // o mapa só baixa quando o globo existe (este componente já é carregado sob demanda)
    import("world-atlas/countries-110m.json").then((mod) => {
      if (cancelled) return;
      const topo = (mod.default ?? mod) as unknown as Topology<{ countries: GeometryCollection }>;
      land = feature(topo, topo.objects.countries) as unknown as GeoPermissibleObjects;
      draw(performance.now());
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={`aspect-square w-full cursor-grab touch-pan-y text-ink active:cursor-grabbing dark:text-white ${className}`} />;
}
