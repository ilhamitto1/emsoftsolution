"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const STORAGE_KEY = "emsoft-intro-seen";

export function SiteIntro() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return false;
    }

    return true;
  });

  useEffect(() => {
    if (!visible || prefersReducedMotion) {
      return;
    }

    const seen = window.localStorage.getItem(STORAGE_KEY);
    const duration = seen ? 900 : 2800;

    const timer = window.setTimeout(() => {
      window.localStorage.setItem(STORAGE_KEY, "1");
      setVisible(false);
    }, duration);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion, visible]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeOut" } }}
          className="fixed inset-0 z-[80] overflow-hidden bg-black"
          aria-hidden="true"
        >
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:56px_56px]" />
            <motion.div
              animate={{ x: ["-15%", "115%"] }}
              transition={{ duration: 1.4, ease: "linear", repeat: Number.POSITIVE_INFINITY }}
              className="absolute inset-y-0 w-1/3 bg-[linear-gradient(90deg,transparent,rgba(215,25,32,0.18),transparent)]"
            />
          </div>

          <div className="flex min-h-screen items-center justify-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative h-[220px] w-[220px] sm:h-[320px] sm:w-[320px]"
            >
              <motion.div
                animate={{
                  boxShadow: [
                    "0 0 0 rgba(215,25,32,0)",
                    "0 0 80px rgba(215,25,32,0.18)",
                    "0 0 0 rgba(215,25,32,0)",
                  ],
                }}
                transition={{ duration: 2.4, repeat: Number.POSITIVE_INFINITY }}
                className="absolute inset-0 rounded-[2rem] border border-white/10"
              />
              <Image
                src="/emsoft-logo.png"
                alt=""
                fill
                priority
                sizes="320px"
                className="object-contain"
              />
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
