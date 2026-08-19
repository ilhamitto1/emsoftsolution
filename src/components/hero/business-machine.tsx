"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { useCallback, useEffect, useMemo, useState } from "react";

type DeviceNode = {
  id: string;
  label: string;
  angle: number;
  radius: number;
  hint: string;
};

const DEVICES: DeviceNode[] = [
  { id: "pos", label: "POS", angle: -72, radius: 138, hint: "Satış nöqtəsi" },
  { id: "monitor", label: "Monitor", angle: -18, radius: 152, hint: "Canlı nəzarət" },
  { id: "printer", label: "Printer", angle: 42, radius: 140, hint: "Çap axını" },
  { id: "skaner", label: "Skaner", angle: 108, radius: 130, hint: "Oxuma zolağı" },
  { id: "terezi", label: "Tərəzi", angle: 168, radius: 145, hint: "Ölçü inteqrasiyası" },
];

function polarToXY(angle: number, radius: number) {
  const rad = (angle * Math.PI) / 180;
  return {
    x: Math.cos(rad) * radius,
    y: Math.sin(rad) * radius,
  };
}

function DeviceVisual({
  label,
  active,
  reduced,
}: {
  label: string;
  active: boolean;
  reduced: boolean;
}) {
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[1.35rem] border p-3 transition-colors duration-500 ${
        active
          ? "border-accent/45 bg-[linear-gradient(180deg,rgba(215,25,32,0.14),rgba(255,255,255,0.04))]"
          : "border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))]"
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-white/70">
          {label}
        </span>
        <motion.span
          animate={reduced || !active ? undefined : { scale: [1, 1.4, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.6, repeat: Number.POSITIVE_INFINITY }}
          className={`h-1.5 w-1.5 rounded-full ${active ? "bg-accent" : "bg-white/30"}`}
        />
      </div>

      <div className="relative mt-2 flex flex-1 items-center justify-center">
        {label === "Monitor" && (
          <div className="relative h-14 w-full overflow-hidden rounded-lg border border-white/10 bg-black/70">
            <motion.div
              animate={reduced ? undefined : { x: ["-100%", "120%"] }}
              transition={{ duration: 3.2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-accent/30 to-transparent"
            />
            <div className="absolute inset-x-2 top-2 h-1 rounded-full bg-white/15" />
            <div className="absolute bottom-2 left-2 right-2 grid grid-cols-3 gap-1">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-2 rounded-sm bg-white/10" />
              ))}
            </div>
          </div>
        )}
        {label === "POS" && (
          <div className="grid h-14 w-16 grid-cols-3 gap-1 rounded-lg border border-white/10 bg-black/70 p-1.5">
            {Array.from({ length: 9 }).map((_, i) => (
              <div
                key={i}
                className={`rounded-sm ${i === 4 ? "bg-accent/60" : "bg-white/10"}`}
              />
            ))}
          </div>
        )}
        {label === "Printer" && (
          <div className="relative h-12 w-20 rounded-lg border border-white/10 bg-black/70">
            <motion.div
              animate={reduced ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 2.4, repeat: Number.POSITIVE_INFINITY }}
              className="absolute left-1/2 top-0 h-4 w-10 -translate-x-1/2 rounded-t bg-white/80"
            />
            <div className="absolute bottom-1 left-1 right-1 h-6 rounded bg-white/8" />
          </div>
        )}
        {label === "Skaner" && (
          <div className="relative h-14 w-14 overflow-hidden rounded-lg border border-white/10 bg-black/70">
            <motion.div
              animate={reduced ? undefined : { y: ["15%", "85%", "15%"] }}
              transition={{ duration: 1.9, repeat: Number.POSITIVE_INFINITY }}
              className="absolute inset-x-1 h-0.5 bg-accent"
            />
          </div>
        )}
        {label === "Tərəzi" && (
          <motion.div
            animate={reduced ? undefined : { opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
            className="rounded-md border border-white/10 bg-black/70 px-3 py-2 font-mono text-sm text-white"
          >
            12.40
          </motion.div>
        )}
      </div>
    </div>
  );
}

export function BusinessMachine() {
  const reduced = useReducedMotion() ?? false;
  const [activeId, setActiveId] = useState(DEVICES[0].id);
  const [hovered, setHovered] = useState<string | null>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springConfig = { stiffness: 120, damping: 22, mass: 0.6 };
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [7, -7]), springConfig);
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-9, 9]), springConfig);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const glow = useMotionTemplate`radial-gradient(circle at ${glowX}% ${glowY}%, rgba(215,25,32,0.28), transparent 38%)`;

  const focusId = hovered ?? activeId;

  useEffect(() => {
    if (reduced || hovered) return;
    let index = 0;
    const timer = window.setInterval(() => {
      index = (index + 1) % DEVICES.length;
      setActiveId(DEVICES[index].id);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [reduced, hovered]);

  const onPointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      pointerX.set(nx);
      pointerY.set(ny);
      glowX.set(((event.clientX - rect.left) / rect.width) * 100);
      glowY.set(((event.clientY - rect.top) / rect.height) * 100);
    },
    [pointerX, pointerY, glowX, glowY],
  );

  const onPointerLeave = useCallback(() => {
    pointerX.set(0);
    pointerY.set(0);
    setHovered(null);
  }, [pointerX, pointerY]);

  const connections = useMemo(
    () =>
      DEVICES.map((device) => {
        const pos = polarToXY(device.angle, device.radius);
        return { ...device, ...pos };
      }),
    [],
  );

  const activeDevice = connections.find((d) => d.id === focusId) ?? connections[0];

  return (
    <div
      className="hero-machine-shell relative mx-auto aspect-square w-full max-w-[620px]"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className="hero-machine-ring hero-machine-ring--outer" />
      <div className="hero-machine-ring hero-machine-ring--inner" />

      <motion.div
        style={{
          rotateX: reduced ? 0 : rotateX,
          rotateY: reduced ? 0 : rotateY,
          transformStyle: "preserve-3d",
          backgroundImage: glow,
        }}
        className="hero-machine-stage relative h-full w-full overflow-hidden rounded-[2.4rem] border border-white/10 bg-[#080a0c] shadow-[0_40px_120px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.06)]"
      >
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(circle_at_center,black,transparent_78%)]" />

        {!reduced &&
          Array.from({ length: 6 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute left-1/2 top-1/2 h-px w-px -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/20"
              animate={{ width: [120, 280], height: [120, 280], opacity: [0.35, 0] }}
              transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, delay: i * 0.65, ease: "easeOut" }}
            />
          ))}

        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="-200 -200 400 400"
          aria-hidden="true"
        >
          {connections.map((device) => {
            const isActive = device.id === focusId;
            return (
              <g key={device.id}>
                <motion.line
                  x1={0}
                  y1={0}
                  x2={device.x}
                  y2={device.y}
                  stroke={isActive ? "rgba(215,25,32,0.75)" : "rgba(255,255,255,0.12)"}
                  strokeWidth={isActive ? 1.5 : 1}
                  strokeDasharray={isActive ? "4 6" : "2 8"}
                  animate={reduced ? undefined : { strokeDashoffset: [0, -40] }}
                  transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                />
                {isActive && !reduced && (
                  <motion.circle
                    r={3}
                    fill="#d71920"
                    animate={{
                      cx: [0, device.x],
                      cy: [0, device.y],
                    }}
                    transition={{ duration: 1.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                  />
                )}
              </g>
            );
          })}
        </svg>

        <motion.div
          animate={reduced ? undefined : { scale: [1, 1.04, 1] }}
          transition={{ duration: 3.6, repeat: Number.POSITIVE_INFINITY }}
          className="absolute left-1/2 top-1/2 z-20 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[1.6rem] border border-accent/35 bg-black/80 shadow-[0_0_60px_rgba(215,25,32,0.25)]"
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-accent/30 blur-xl" />
            <div className="relative h-9 w-9 rounded-full bg-accent shadow-[0_0_24px_rgba(215,25,32,0.55)]" />
          </div>
          <span className="absolute -bottom-7 font-mono text-[9px] uppercase tracking-[0.32em] text-white/55">
            Core
          </span>
        </motion.div>

        {connections.map((device) => {
          const isActive = device.id === focusId;
          return (
            <motion.button
              key={device.id}
              type="button"
              aria-label={`${device.label} — ${device.hint}`}
              onMouseEnter={() => setHovered(device.id)}
              onFocus={() => setHovered(device.id)}
              onClick={() => setActiveId(device.id)}
              style={{
                left: `calc(50% + ${device.x}px)`,
                top: `calc(50% + ${device.y}px)`,
              }}
              animate={
                reduced
                  ? undefined
                  : {
                      scale: isActive ? 1.06 : 1,
                    }
              }
              className={`absolute z-30 h-[4.5rem] w-[5.5rem] -translate-x-1/2 -translate-y-1/2 rounded-[1.4rem] p-1 outline-none transition-shadow sm:h-[5.5rem] sm:w-[6.5rem] ${
                isActive
                  ? "shadow-[0_0_40px_rgba(215,25,32,0.22)]"
                  : "shadow-[0_12px_40px_rgba(0,0,0,0.35)]"
              }`}
            >
              <DeviceVisual label={device.label} active={isActive} reduced={reduced} />
            </motion.button>
          );
        })}

        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
          <div className="rounded-2xl border border-white/10 bg-black/55 px-3 py-2 backdrop-blur-sm">
            <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-foreground-muted">
              Aktiv modul
            </p>
            <p className="mt-1 text-sm font-medium text-white">{activeDevice.label}</p>
            <p className="text-xs text-foreground-muted">{activeDevice.hint}</p>
          </div>
          <div className="hidden gap-2 sm:flex">
            {["Data", "Sync", "Live"].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.24em] text-white/75"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
