"use client";

import { useEffect, useRef } from "react";
import landRows from "./earth-points.json";

// Land samples from Natural Earth 1:110m. Precompute sphere coordinates once.
const radians = Math.PI / 180;
const land = landRows.flatMap(([latitude = 0, ...longitudes]) => {
  const lat = latitude * radians;
  return longitudes.map((longitude) => ({
    x: Math.cos(lat) * Math.sin(longitude * radians),
    y: Math.sin(lat),
    z: Math.cos(lat) * Math.cos(longitude * radians),
  }));
});

export function HeroEarth() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let size = 0;
    let rotation = -0.25;
    let visible = false;
    let timer = 0;
    let previous = 0;

    function draw() {
      if (!context || !size) return;
      const radius = size * 0.44;
      const center = size / 2;
      context.clearRect(0, 0, size, size);
      const gradient = context.createRadialGradient(center * 0.75, center * 0.65, 0, center, center, radius);
      gradient.addColorStop(0, "rgba(67, 137, 247, 0.24)");
      gradient.addColorStop(0.84, "rgba(30, 82, 184, 0.16)");
      gradient.addColorStop(1, "rgba(94, 153, 255, 0.32)");
      context.beginPath();
      context.arc(center, center, radius, 0, Math.PI * 2);
      context.fillStyle = gradient;
      context.fill();
      context.strokeStyle = "rgba(105, 166, 255, 0.38)";
      context.stroke();

      const turnCos = Math.cos(rotation);
      const turnSin = Math.sin(rotation);
      const tilt = 0.19;
      const tiltCos = Math.cos(tilt);
      const tiltSin = Math.sin(tilt);
      context.fillStyle = "#75afff";
      for (const point of land) {
        const x = point.x * turnCos + point.z * turnSin;
        const longitudeDepth = point.z * turnCos - point.x * turnSin;
        const y = point.y * tiltCos - longitudeDepth * tiltSin;
        const depth = longitudeDepth * tiltCos + point.y * tiltSin;
        if (depth <= 0) continue;
        const dot = (0.6 + depth * 0.6) * (size / 640);
        context.globalAlpha = 0.25 + depth * 0.7;
        context.fillRect(center + x * radius - dot, center - y * radius - dot, dot * 2, dot * 2);
      }
      context.globalAlpha = 1;
    }

    function resize() {
      if (!canvas || !context) return;
      size = canvas.clientWidth;
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = Math.round(size * ratio);
      canvas.height = canvas.width;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    }

    function updateAnimation() {
      if (timer) window.clearInterval(timer);
      timer = 0;
      if (!visible || document.hidden || motion.matches) return;
      previous = performance.now();
      timer = window.setInterval(() => {
        const now = performance.now();
        rotation += (now - previous) * 0.00011;
        previous = now;
        draw();
      }, 42);
    }

    const intersection = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      updateAnimation();
    });
    const dimensions = new ResizeObserver(resize);
    dimensions.observe(canvas);
    intersection.observe(canvas);
    motion.addEventListener("change", updateAnimation);
    document.addEventListener("visibilitychange", updateAnimation);
    resize();

    return () => {
      window.clearInterval(timer);
      dimensions.disconnect();
      intersection.disconnect();
      motion.removeEventListener("change", updateAnimation);
      document.removeEventListener("visibilitychange", updateAnimation);
    };
  }, []);

  return <canvas ref={ref} className="hero-earth" aria-hidden="true" />;
}
