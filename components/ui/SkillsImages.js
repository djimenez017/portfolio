"use client";

import { useEffect, useRef, useState } from "react";
import { FaHtml5, FaCss3Alt, FaReact } from "react-icons/fa";
import {
  BiLogoTailwindCss,
  BiLogoJavascript,
  BiLogoGraphql,
} from "react-icons/bi";
import { SiNextdotjs, SiApollographql, SiPrisma } from "react-icons/si";

const ICON = 72;
const DRIFT_SPEED = 0.42;
const REPEL_RADIUS = 150;
const PUSH = 2.4;
const MAX_PUSH = 9;

const skills = [
  { Icon: FaHtml5, title: "HTML" },
  { Icon: FaCss3Alt, title: "CSS" },
  { Icon: BiLogoTailwindCss, title: "TailwindCSS" },
  { Icon: BiLogoJavascript, title: "Javascript" },
  { Icon: FaReact, title: "ReactJS" },
  { Icon: SiNextdotjs, title: "NextJS" },
  { Icon: BiLogoGraphql, title: "GraphQL" },
  { Icon: SiApollographql, title: "Apollo" },
  { Icon: SiPrisma, title: "Prisma" },
];

function drift() {
  const direction = Math.random() < 0.5 ? -1 : 1;
  return direction * DRIFT_SPEED;
}

function settleDrift(body) {
  const speed = Math.hypot(body.dx, body.dy) || 0.01;
  body.dx = (body.dx / speed) * DRIFT_SPEED;
  body.dy = (body.dy / speed) * DRIFT_SPEED;
}

function bounceApart(a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const distance = Math.hypot(dx, dy) || 0.01;
  if (distance >= ICON) return;

  const nx = dx / distance;
  const ny = dy / distance;
  const overlap = ICON - distance;
  a.x -= nx * overlap * 0.5;
  a.y -= ny * overlap * 0.5;
  b.x += nx * overlap * 0.5;
  b.y += ny * overlap * 0.5;

  const avx = a.dx + a.ox;
  const avy = a.dy + a.oy;
  const bvx = b.dx + b.ox;
  const bvy = b.dy + b.oy;
  const closing = (bvx - avx) * nx + (bvy - avy) * ny;
  if (closing >= 0) return;

  const aNormal = avx * nx + avy * ny;
  const bNormal = bvx * nx + bvy * ny;
  a.dx = avx + (bNormal - aNormal) * nx;
  a.dy = avy + (bNormal - aNormal) * ny;
  b.dx = bvx + (aNormal - bNormal) * nx;
  b.dy = bvy + (aNormal - bNormal) * ny;
  a.ox = 0;
  a.oy = 0;
  b.ox = 0;
  b.oy = 0;
  settleDrift(a);
  settleDrift(b);
}

function keepInside(body, maxX, maxY) {
  if (body.x <= 0) {
    body.x = 0;
    body.dx = Math.abs(body.dx);
    body.ox = 0;
  } else if (body.x >= maxX) {
    body.x = maxX;
    body.dx = -Math.abs(body.dx);
    body.ox = 0;
  }

  if (body.y <= 0) {
    body.y = 0;
    body.dy = Math.abs(body.dy);
    body.oy = 0;
  } else if (body.y >= maxY) {
    body.y = maxY;
    body.dy = -Math.abs(body.dy);
    body.oy = 0;
  }
}

export default function SkillsImages() {
  const boxRef = useRef(null);
  const iconRefs = useRef([]);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reduced) return undefined;
    const box = boxRef.current;
    if (!box) return undefined;

    const bodies = skills.map((_, index) => ({
      x: 0,
      y: 0,
      dx: drift(),
      dy: drift(),
      ox: 0,
      oy: 0,
      col: index % 3,
      row: Math.floor(index / 3),
      placed: false,
    }));

    const pointer = { x: 0, y: 0, inside: false };

    function bounds() {
      const { width, height } = box.getBoundingClientRect();
      return {
        width,
        height,
        maxX: Math.max(0, width - ICON),
        maxY: Math.max(0, height - ICON),
      };
    }

    function place(maxX, maxY) {
      bodies.forEach((body) => {
        body.x = ((body.col + 0.5) / 3) * maxX;
        body.y = ((body.row + 0.5) / 3) * maxY;
        body.placed = true;
      });
    }

    function onMove(event) {
      const rect = box.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.inside = true;
    }

    function onLeave() {
      pointer.inside = false;
    }

    box.addEventListener("pointermove", onMove);
    box.addEventListener("pointerleave", onLeave);

    let frame = 0;

    function tick() {
      const { width, height, maxX, maxY } = bounds();

      if (width >= ICON && height >= ICON && !bodies[0].placed) {
        place(maxX, maxY);
      }

      bodies.forEach((body) => {
        if (!body.placed) return;

        const centerX = body.x + ICON / 2;
        const centerY = body.y + ICON / 2;
        let near = false;

        if (pointer.inside) {
          const awayX = centerX - pointer.x;
          const awayY = centerY - pointer.y;
          const distance = Math.hypot(awayX, awayY) || 0.01;

          if (distance < REPEL_RADIUS) {
            near = true;
            const force = ((REPEL_RADIUS - distance) / REPEL_RADIUS) * PUSH;
            body.ox += (awayX / distance) * force;
            body.oy += (awayY / distance) * force;
          }
        }

        const pushSpeed = Math.hypot(body.ox, body.oy);
        if (pushSpeed > MAX_PUSH) {
          body.ox = (body.ox / pushSpeed) * MAX_PUSH;
          body.oy = (body.oy / pushSpeed) * MAX_PUSH;
        }

        body.ox *= 0.86;
        body.oy *= 0.86;
        body.x += body.dx + body.ox;
        body.y += body.dy + body.oy;
        body.near = near;
      });

      for (let pass = 0; pass < 2; pass += 1) {
        for (let i = 0; i < bodies.length; i += 1) {
          if (!bodies[i].placed) continue;
          for (let j = i + 1; j < bodies.length; j += 1) {
            if (!bodies[j].placed) continue;
            bounceApart(bodies[i], bodies[j]);
          }
        }
      }

      bodies.forEach((body, index) => {
        if (!body.placed) return;
        keepInside(body, maxX, maxY);

        const icon = iconRefs.current[index];
        if (!icon) return;
        icon.style.transform = `translate(${body.x}px, ${body.y}px)`;
        icon.style.color = body.near ? "#ed6f07" : "#52575A";
      });

      frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);

    const resize = new ResizeObserver(() => {
      const { width, height, maxX, maxY } = bounds();
      if (width < ICON || height < ICON) return;
      if (!bodies[0].placed) {
        place(maxX, maxY);
        return;
      }
      bodies.forEach((body) => {
        body.x = Math.min(Math.max(0, body.x), maxX);
        body.y = Math.min(Math.max(0, body.y), maxY);
      });
    });
    resize.observe(box);

    return () => {
      cancelAnimationFrame(frame);
      box.removeEventListener("pointermove", onMove);
      box.removeEventListener("pointerleave", onLeave);
      resize.disconnect();
    };
  }, [reduced]);

  if (reduced) {
    return (
      <div className="grid h-full grid-cols-3 place-items-center gap-8 text-6xl lg:text-7xl">
        {skills.map(({ Icon, title }) => (
          <div key={title} className="text-lightGrey" title={title}>
            <Icon aria-hidden="true" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div ref={boxRef} className="relative h-full overflow-hidden">
      {skills.map(({ Icon, title }, index) => (
        <div
          key={title}
          ref={(node) => {
            iconRefs.current[index] = node;
          }}
          title={title}
          className="absolute left-0 top-0 text-6xl text-lightGrey will-change-transform lg:text-7xl"
          style={{ width: ICON, height: ICON }}
        >
          <Icon aria-hidden="true" />
        </div>
      ))}
    </div>
  );
}
