"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export function LogoIntroSplash() {
  const pathname = usePathname();
  const [initialIsHome] = useState(() => pathname === "/");
  const [done, setDone] = useState(false);
  const [releasing, setReleasing] = useState(false);

  const backdropRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const loaderMetaRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const flyingWrapRef = useRef<HTMLDivElement>(null);
  const flyingCardRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!initialIsHome) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const backdrop = backdropRef.current;
    const halo = haloRef.current;
    const loaderMeta = loaderMetaRef.current;
    const progressBar = progressBarRef.current;
    const flyingWrap = flyingWrapRef.current;
    const flyingCard = flyingCardRef.current;
    const sheen = sheenRef.current;

    if (
      prefersReduced ||
      !backdrop ||
      !halo ||
      !loaderMeta ||
      !progressBar ||
      !flyingWrap ||
      !flyingCard ||
      !sheen ||
      typeof flyingCard.animate !== "function"
    ) {
      if (backdrop) backdrop.style.display = "none";
      if (flyingWrap) flyingWrap.style.display = "none";
      const immediateTimer = setTimeout(() => setDone(true), 0);
      return () => clearTimeout(immediateTimer);
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const navLogoWrap = document.getElementById("gstucc-navbar-logo-wrap");
    const activeAnims: Animation[] = [];
    const timers: ReturnType<typeof setTimeout>[] = [];

    const restoreAll = () => {
      document.body.style.overflow = previousOverflow;
      if (navLogoWrap) {
        navLogoWrap.style.opacity = "";
        navLogoWrap.style.transition = "";
      }
    };

    // Stage 1 (0ms -> 1180ms): Pure white stage, 3D perspective center reveal, sheen sweep, hairline progress bar
    const enterAnim = flyingCard.animate(
      [
        {
          opacity: 0,
          transform:
            "perspective(1000px) translateZ(-90px) rotateX(18deg) rotateY(-14deg) scale(0.76)",
        },
        {
          opacity: 1,
          transform:
            "perspective(1000px) translateZ(12px) rotateX(-3deg) rotateY(4deg) scale(1.03)",
          offset: 0.68,
        },
        {
          opacity: 1,
          transform:
            "perspective(1000px) translateZ(0px) rotateX(0deg) rotateY(0deg) scale(1)",
        },
      ],
      {
        duration: 700,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "forwards",
      }
    );
    activeAnims.push(enterAnim);

    timers.push(
      setTimeout(() => {
        halo.style.opacity = "1";
        const sheenAnim = sheen.animate(
          [
            { transform: "translateX(-150%) skewX(-22deg)", opacity: 0 },
            { opacity: 0.85, offset: 0.35 },
            { transform: "translateX(260%) skewX(-22deg)", opacity: 0 },
          ],
          {
            duration: 780,
            easing: "ease-in-out",
            fill: "forwards",
          }
        );
        activeAnims.push(sheenAnim);
      }, 320)
    );

    const barAnim = progressBar.animate(
      [
        { transform: "scaleX(0)" },
        { transform: "scaleX(0.68)", offset: 0.55 },
        { transform: "scaleX(1)" },
      ],
      {
        duration: 1060,
        delay: 100,
        easing: "cubic-bezier(0.65, 0, 0.35, 1)",
        fill: "forwards",
      }
    );
    activeAnims.push(barAnim);

    // Stage 2 (1180ms -> 1940ms): Option A — 3D Glide & Tilt pixel-exact FLIP flight to top-left Navbar corner
    timers.push(
      setTimeout(() => {
        setReleasing(true);

        // Hide navbar logo briefly during glide so only the single 3D flying emblem travels into the corner
        if (navLogoWrap) {
          navLogoWrap.style.transition = "opacity 220ms ease-out";
          navLogoWrap.style.opacity = "0";
        }

        // Fade out progress bar & halo cleanly
        const metaOut = loaderMeta.animate(
          [
            { opacity: 1, transform: "translateX(-50%) translateY(0px)" },
            { opacity: 0, transform: "translateX(-50%) translateY(10px)" },
          ],
          { duration: 240, easing: "ease-out", fill: "forwards" }
        );
        activeAnims.push(metaOut);
        halo.style.opacity = "0";

        // Measure pixel-exact FLIP delta from center flying logo to top-left navbar square emblem
        const anchor = document.getElementById("gstucc-navbar-logo-anchor");
        const fromRect = flyingWrap.getBoundingClientRect();
        const toRect = anchor?.getBoundingClientRect();

        if (toRect && toRect.width > 0 && fromRect.width > 0) {
          const fromCx = fromRect.left + fromRect.width / 2;
          const fromCy = fromRect.top + fromRect.height / 2;
          const toCx = toRect.left + toRect.width / 2;
          const toCy = toRect.top + toRect.height / 2;

          const dx = toCx - fromCx;
          const dy = toCy - fromCy;
          const targetScale = toRect.width / fromRect.width;

          const flyAnim = flyingWrap.animate(
            [
              {
                transform:
                  "translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale(1)",
                filter: "drop-shadow(0 12px 24px rgba(23, 89, 93, 0.16))",
              },
              {
                transform: `translate3d(${dx * 0.42}px, ${dy * 0.62}px, 40px) rotateX(10deg) rotateY(-20deg) rotateZ(-6deg) scale(${0.58 + targetScale * 0.42})`,
                filter: "drop-shadow(0 18px 28px rgba(6, 63, 56, 0.22))",
                offset: 0.48,
              },
              {
                transform: `translate3d(${dx}px, ${dy}px, 0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale(${targetScale})`,
                filter: "drop-shadow(0 0px 0px rgba(0, 0, 0, 0))",
              },
            ],
            {
              duration: 760,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              fill: "forwards",
            }
          );
          activeAnims.push(flyAnim);
        } else {
          // Graceful fallback fade if anchor isn't visible
          const fallbackOut = flyingWrap.animate(
            [
              { opacity: 1, transform: "scale(1)" },
              { opacity: 0, transform: "scale(0.85)" },
            ],
            { duration: 500, easing: "ease-out", fill: "forwards" }
          );
          activeAnims.push(fallbackOut);
        }

        // Dissolve pure white backdrop to reveal the live GSTU Career Club homepage underneath
        const bgFade = backdrop.animate(
          [
            { opacity: 1 },
            { opacity: 0.92, offset: 0.28 },
            { opacity: 0 },
          ],
          {
            duration: 660,
            delay: 110,
            easing: "cubic-bezier(0.4, 0, 0.2, 1)",
            fill: "forwards",
          }
        );
        activeAnims.push(bgFade);

        // Reveal full horizontal navbar lockup right as emblem docks into top-left corner
        timers.push(
          setTimeout(() => {
            if (navLogoWrap) {
              navLogoWrap.style.opacity = "1";
            }
          }, 680)
        );

        // Stage 3 (1920ms): Seamless crossfade handoff + complete unmount & scroll unlock
        timers.push(
          setTimeout(() => {
            const handoff = flyingWrap.animate(
              [{ opacity: 1 }, { opacity: 0 }],
              { duration: 180, easing: "ease-out", fill: "forwards" }
            );
            activeAnims.push(handoff);

            timers.push(
              setTimeout(() => {
                restoreAll();
                setDone(true);
              }, 190)
            );
          }, 740)
        );
      }, 1180)
    );

    // Failsafe unlock so overlay can never stall even if a tab is backgrounded mid-flight
    timers.push(
      setTimeout(() => {
        restoreAll();
        setDone(true);
      }, 2800)
    );

    return () => {
      timers.forEach((t) => clearTimeout(t));
      activeAnims.forEach((a) => {
        try {
          a.cancel();
        } catch {
          // ignore already-canceled animations
        }
      });
      restoreAll();
    };
  }, [initialIsHome]);

  if (!initialIsHome || done) return null;

  return (
    <div
      id="gstucc-logo-intro"
      role="presentation"
      aria-hidden="true"
      className={`fixed inset-0 z-[95] select-none ${
        releasing ? "pointer-events-none" : "pointer-events-auto"
      }`}
      style={{ perspective: "1100px", transformStyle: "preserve-3d" }}
    >
      {/* Pure White Studio Backdrop */}
      <div
        ref={backdropRef}
        className="absolute inset-0 flex flex-col items-center justify-center"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, #FFFFFF 0%, #F7FBFA 100%)",
        }}
      >
        {/* Top 3px Official GSTUCC Brand Gradient Strip matching Navbar */}
        <div
          className="absolute inset-x-0 top-0 h-[3px]"
          style={{
            background:
              "linear-gradient(90deg, #063F38 0%, #17595D 50%, #232935 100%)",
          }}
        />

        {/* Subtle Teal Radial Glow Behind Center Logo */}
        <div
          ref={haloRef}
          className="h-48 w-48 sm:h-56 sm:w-56 rounded-full blur-3xl opacity-0 transition-opacity duration-500"
          style={{ background: "rgba(23, 89, 93, 0.14)" }}
        />

        {/* Hairline Progress Bar + Tagline Below Center Logo */}
        <div
          ref={loaderMetaRef}
          className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center gap-2.5"
          style={{ top: "calc(46% + 92px)" }}
        >
          <div
            className="h-[3px] w-40 sm:w-44 overflow-hidden rounded-full"
            style={{ background: "#DCEAE8" }}
          >
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left rounded-full"
              style={{
                background:
                  "linear-gradient(90deg, #063F38 0%, #17595D 55%, #1ECAD3 100%)",
                transform: "scaleX(0)",
              }}
            />
          </div>
          <span
            className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em]"
            style={{ color: "#17595D" }}
          >
            Join &amp; Grow With Us
          </span>
        </div>
      </div>

      {/* 3D Flying Official GSTUCC Logo (Center -> Pixel-Exact Top-Left Navbar Dock) */}
      <div
        ref={flyingWrapRef}
        className="pointer-events-none absolute left-1/2 top-[46%] -ml-16 -mt-16 h-32 w-32 sm:-ml-20 sm:-mt-20 sm:h-40 sm:w-40"
        style={{ transformStyle: "preserve-3d", willChange: "transform, opacity" }}
      >
        <div
          ref={flyingCardRef}
          className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/brand/gstucc_logo_intro.webp"
            alt="GSTU Career Club"
            width={512}
            height={512}
            fetchPriority="high"
            decoding="sync"
            className="h-full w-full object-contain"
          />
          <div
            ref={sheenRef}
            className="pointer-events-none absolute inset-y-0 w-14 opacity-0"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.82), transparent)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
