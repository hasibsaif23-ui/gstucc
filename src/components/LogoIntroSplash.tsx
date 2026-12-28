"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

// Exact official GSTUCC logo geometry in 512x512 coordinate space
// (fitted to public/images/brand/gstucc_logo_intro.webp with <0.8px mean error)
const OUTER_CX = 270.0;
const OUTER_CY = 188.5;
const OUTER_RX = 184.4;
const OUTER_RY = 169.0;

const INNER_CX = 281.4;
const INNER_CY = 189.2;
const INNER_RX = 163.3;
const INNER_RY = 153.3;

const OFFICIAL_ARROW_PATH =
  "M466,103 L397,14 L332,104 L332,106 L366,107 L363,132 L352,165 L340,188 L317,219 L289,246 L260,267 L230,283 L213,290 L173,301 L171,299 L158,303 L144,304 L132,303 L132,306 L107,306 L77,303 L45,296 L68,307 L102,316 L126,319 L165,319 L192,316 L231,308 L267,297 L295,286 L321,273 L342,260 L363,244 L380,228 L403,200 L424,162 L435,128 L438,105 Z";

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const smoothstep = (e0: number, e1: number, x: number) => {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};

/**
 * Generates a crisp tapered clockwise crescent SVG path that begins as a
 * rounded calligraphic brush sweep at 12 o'clock and converges seamlessly into
 * the exact eccentric GSTU Career Club emblem ring.
 */
function buildTaperedRingPath(
  tailDeg: number,
  headDeg: number,
  morphToOfficial: number
): string {
  const span = headDeg - tailDeg;
  if (span < 1.5) return "";

  const steps = 68;
  const outer: string[] = [];
  const inner: string[] = [];

  let headMx = 0;
  let headMy = 0;
  let headNx = 0;
  let headNy = 0;
  let headH = 0;
  let headTx = 0;
  let headTy = 0;

  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const deg = tailDeg + span * u;
    const rad = (deg * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);

    const ox = OUTER_CX + OUTER_RX * cos;
    const oy = OUTER_CY + OUTER_RY * sin;
    const ix = INNER_CX + INNER_RX * cos;
    const iy = INNER_CY + INNER_RY * sin;

    const mx = (ox + ix) * 0.5;
    const my = (oy + iy) * 0.5;
    const dx = ox - ix;
    const dy = oy - iy;
    const dist = Math.hypot(dx, dy) || 1;
    const nx = dx / dist;
    const ny = dy / dist;
    const hOfficial = dist * 0.5;

    // Tapered calligraphic whip profile: needle tail -> plump rounded leading tip
    const whipWidth = 14.2 * Math.pow(u, 0.86);

    // Subtle natural taper at resting ring terminals (3 o'clock & 1 o'clock)
    let officialTaper = 1;
    if (u < 0.04) {
      officialTaper = 0.2 + 0.8 * (u / 0.04);
    } else if (u > 0.97) {
      officialTaper = 0.58 + 0.42 * ((1 - u) / 0.03);
    }

    const h =
      whipWidth * (1 - morphToOfficial) +
      hOfficial * officialTaper * morphToOfficial;

    const pxOut = mx + nx * h;
    const pyOut = my + ny * h;
    const pxIn = mx - nx * h;
    const pyIn = my - ny * h;

    outer.push(`${pxOut.toFixed(1)},${pyOut.toFixed(1)}`);
    inner.push(`${pxIn.toFixed(1)},${pyIn.toFixed(1)}`);

    if (i === steps) {
      headMx = mx;
      headMy = my;
      headNx = nx;
      headNy = ny;
      headH = h;
      // Clockwise tangent vector along ellipse
      const rawTx = -OUTER_RX * sin;
      const rawTy = OUTER_RY * cos;
      const tLen = Math.hypot(rawTx, rawTy) || 1;
      headTx = rawTx / tLen;
      headTy = rawTy / tLen;
    }
  }

  // Add smooth rounded semicircular brush cap on the leading tip while sweeping
  const capPoints: string[] = [];
  const capStrength = 1 - morphToOfficial * 0.72;
  if (headH > 1.5 && capStrength > 0.08) {
    const capSteps = 7;
    const capRadius = headH * capStrength;
    for (let j = 1; j < capSteps; j++) {
      const a = (j / capSteps) * Math.PI; // 0 (outer) -> PI (inner)
      const cx =
        headMx +
        headNx * (headH * Math.cos(a)) +
        headTx * (capRadius * Math.sin(a));
      const cy =
        headMy +
        headNy * (headH * Math.cos(a)) +
        headTy * (capRadius * Math.sin(a));
      capPoints.push(`${cx.toFixed(1)},${cy.toFixed(1)}`);
    }
  }

  inner.reverse();
  const allPts = [...outer, ...capPoints, ...inner];
  return `M${allPts[0]} L${allPts.slice(1).join(" L")} Z`;
}

export function LogoIntroSplash() {
  const pathname = usePathname();
  const [initialIsHome] = useState(() => pathname === "/");
  const [done, setDone] = useState(false);
  const [releasing, setReleasing] = useState(false);

  const backdropRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const flyingWrapRef = useRef<HTMLDivElement>(null);
  const svgLayerRef = useRef<SVGSVGElement>(null);
  const ringPathRef = useRef<SVGPathElement>(null);
  const arrowGroupRef = useRef<SVGGElement>(null);
  const arrowMaskGroupRef = useRef<SVGGElement>(null);
  const gstuGroupRef = useRef<SVGGElement>(null);
  const careerClubGroupRef = useRef<SVGGElement>(null);
  const sheenRectRef = useRef<SVGRectElement>(null);
  const finalLogoImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const clearPrePaintCurtain = () => {
      document.documentElement.classList.remove("gstucc-splash-pending");
    };

    if (!initialIsHome) {
      clearPrePaintCurtain();
      return;
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const backdrop = backdropRef.current;
    const halo = haloRef.current;
    const flyingWrap = flyingWrapRef.current;
    const svgLayer = svgLayerRef.current;
    const ringPath = ringPathRef.current;
    const arrowGroup = arrowGroupRef.current;
    const arrowMaskGroup = arrowMaskGroupRef.current;
    const gstuGroup = gstuGroupRef.current;
    const careerClubGroup = careerClubGroupRef.current;
    const sheenRect = sheenRectRef.current;
    const finalLogoImg = finalLogoImgRef.current;

    if (
      prefersReduced ||
      !backdrop ||
      !halo ||
      !flyingWrap ||
      !svgLayer ||
      !ringPath ||
      !arrowGroup ||
      !arrowMaskGroup ||
      !gstuGroup ||
      !careerClubGroup ||
      !sheenRect ||
      !finalLogoImg ||
      typeof flyingWrap.animate !== "function"
    ) {
      clearPrePaintCurtain();
      if (backdrop) backdrop.style.display = "none";
      if (flyingWrap) flyingWrap.style.display = "none";
      const immediateTimer = setTimeout(() => setDone(true), 0);
      return () => clearTimeout(immediateTimer);
    }

    // #gstucc-logo-intro (z-[9998]) is now mounted and painted on top; hand off seamlessly from pre-paint curtain (z-[9997])
    clearPrePaintCurtain();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const navLogoWrap = document.getElementById("gstucc-navbar-logo-wrap");
    const activeAnims: Animation[] = [];
    const timers: ReturnType<typeof setTimeout>[] = [];
    let rafId = 0;
    let stage2Triggered = false;

    const restoreAll = () => {
      clearPrePaintCurtain();
      document.body.style.overflow = previousOverflow;
      if (navLogoWrap) {
        navLogoWrap.style.opacity = "";
        navLogoWrap.style.transition = "";
      }
    };

    // Timing constants tuned for instant-start, silky-smooth cinematic preloader (~2.05s total)
    const RING_START = 0;
    const RING_DURATION = 640; // 0ms -> 640ms: Instant clockwise tapered whip-sweep
    const ARROW_START = 500;
    const ARROW_DURATION = 460; // 500ms -> 960ms: Curved bottom-left teal arrow swoop
    const GSTU_START = 680;
    const GSTU_DURATION = 300; // 680ms -> 980ms: "G S T U" crisp rise
    const CC_START = 760;
    const CC_DURATION = 290; // 760ms -> 1050ms: "CAREER CLUB" crisp rise
    const SHEEN_START = 940;
    const SHEEN_DURATION = 300; // 940ms -> 1240ms: Glossy metallic sheen sweep
    const STAGE2_START = 1260; // 1260ms -> 1940ms: Option A — Silky 3D Glide & Tilt to top-left corner

    const launchStage2Dock = () => {
      if (stage2Triggered) return;
      stage2Triggered = true;
      setReleasing(true);

      // Lock clean raster logo for butter-smooth GPU 3D flight
      finalLogoImg.style.opacity = "1";
      svgLayer.style.opacity = "0";
      halo.style.opacity = "0";

      // Briefly hide navbar lockup so only the single 3D flying emblem travels into the corner
      if (navLogoWrap) {
        navLogoWrap.style.transition = "opacity 220ms ease-out";
        navLogoWrap.style.opacity = "0";
      }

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
            duration: 680,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            fill: "forwards",
          }
        );
        activeAnims.push(flyAnim);
      } else {
        const fallbackOut = flyingWrap.animate(
          [
            { opacity: 1, transform: "scale(1)" },
            { opacity: 0, transform: "scale(0.85)" },
          ],
          { duration: 460, easing: "ease-out", fill: "forwards" }
        );
        activeAnims.push(fallbackOut);
      }

      // Dissolve pure white stage into the live GSTU Career Club homepage
      const bgFade = backdrop.animate(
        [{ opacity: 1 }, { opacity: 0.9, offset: 0.25 }, { opacity: 0 }],
        {
          duration: 580,
          delay: 90,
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
        }, 600)
      );

      // Stage 3: Seamless pixel-exact crossfade handoff + complete unmount
      timers.push(
        setTimeout(() => {
          const handoff = flyingWrap.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 160,
            easing: "ease-out",
            fill: "forwards",
          });
          activeAnims.push(handoff);

          timers.push(
            setTimeout(() => {
              restoreAll();
              setDone(true);
            }, 170)
          );
        }, 660)
      );
    };

    // Stage 1: 60fps procedural video-matched logo generation
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;

      // 1. Clockwise tapered crescent ring whip-sweep (starts immediately with visible leading stroke)
      const ringT = clamp01((elapsed - RING_START) / RING_DURATION);
      {
        const headEase = easeOutQuart(ringT);
        // Tail lingers briefly at 12 o'clock so the crescent opens gracefully, then pulls to 3 o'clock (357.4 deg)
        const tailEase = easeInOutCubic(clamp01((ringT - 0.08) / 0.92));
        const headDeg = 296 + (657.6 - 296) * headEase; // 296 deg -> 297.6 deg (+360)
        const tailDeg = 270 + (357.4 - 270) * tailEase; // 270 deg -> 357.4 deg
        const morph = smoothstep(0.5, 1.0, ringT);
        ringPath.setAttribute("d", buildTaperedRingPath(tailDeg, headDeg, morph));
      }

      // 2. Curved rising teal arrow swoop from bottom-left with synchronized live ring-crossing cutout
      const arrowT = clamp01((elapsed - ARROW_START) / ARROW_DURATION);
      if (arrowT > 0) {
        const e = easeOutCubic(arrowT);
        const inv = 1 - e;
        // Quadratic Bezier curved launch trajectory riding the arrow's natural arc
        const tx = inv * inv * -235 + 2 * inv * e * -68;
        const ty = inv * inv * 175 + 2 * inv * e * 105;
        const rot = inv * inv * 18 + 2 * inv * e * 5;
        const sc = 0.88 + 0.12 * e;
        const arrowOp = clamp01(arrowT / 0.18);

        const xform = `translate(${tx.toFixed(1)} ${ty.toFixed(1)}) translate(256 256) rotate(${rot.toFixed(2)}) scale(${sc.toFixed(4)}) translate(-256 -256)`;
        arrowGroup.setAttribute("transform", xform);
        arrowGroup.style.opacity = arrowOp.toFixed(3);
        arrowMaskGroup.setAttribute("transform", xform);
        arrowMaskGroup.style.opacity = arrowOp.toFixed(3);
      }

      // 3. Crisp official "G S T U" wordmark rise
      const gstuT = clamp01((elapsed - GSTU_START) / GSTU_DURATION);
      if (gstuT > 0) {
        const e = easeOutCubic(gstuT);
        gstuGroup.setAttribute("transform", `translate(0 ${((1 - e) * 22).toFixed(1)})`);
        gstuGroup.style.opacity = e.toFixed(3);
      }

      // 4. Crisp official "CAREER CLUB" wordmark rise
      const ccT = clamp01((elapsed - CC_START) / CC_DURATION);
      if (ccT > 0) {
        const e = easeOutCubic(ccT);
        careerClubGroup.setAttribute("transform", `translate(0 ${((1 - e) * 16).toFixed(1)})`);
        careerClubGroup.style.opacity = e.toFixed(3);
      }

      // 5. Soft studio halo & diagonal glossy highlight sweep across completed emblem
      if (elapsed >= 760) {
        halo.style.opacity = "1";
      }

      const sheenT = clamp01((elapsed - SHEEN_START) / SHEEN_DURATION);
      if (sheenT > 0 && sheenT < 1) {
        const sx = -260 + easeInOutCubic(sheenT) * 920;
        sheenRect.setAttribute("x", sx.toFixed(1));
        sheenRect.style.opacity = (Math.sin(sheenT * Math.PI) * 0.72).toFixed(3);
      } else {
        sheenRect.style.opacity = "0";
      }

      // 6. Seamless handoff from vector construction -> crisp unified official WebP right before 3D flight
      if (elapsed >= 1090) {
        const handT = clamp01((elapsed - 1090) / 130);
        finalLogoImg.style.opacity = handT.toFixed(3);
        svgLayer.style.opacity = (1 - handT).toFixed(3);
      }

      if (elapsed < STAGE2_START) {
        rafId = requestAnimationFrame(tick);
      } else {
        launchStage2Dock();
      }
    };

    // Draw frame 0 synchronously before first paint handoff so there is zero blank white gap
    ringPath.setAttribute("d", buildTaperedRingPath(270, 296, 0));
    rafId = requestAnimationFrame(tick);

    // Failsafe cleanup so overlay can never stall even if browser tab is backgrounded
    timers.push(
      setTimeout(() => {
        if (!stage2Triggered) {
          launchStage2Dock();
        }
      }, 1900)
    );
    timers.push(
      setTimeout(() => {
        restoreAll();
        setDone(true);
      }, 3600)
    );

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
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
    <>
      {/* Plain 2D Fixed Pure-White Studio Backdrop at z-[9998] with inline critical layout so frame 0 is 100% white before CSS/hydration */}
      <div
        ref={backdropRef}
        id="gstucc-logo-intro"
        role="presentation"
        aria-hidden="true"
        className={`fixed inset-0 z-[9998] flex items-center justify-center bg-white select-none ${
          releasing ? "pointer-events-none" : "pointer-events-auto"
        }`}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9998,
          backgroundColor: "#FFFFFF",
          background:
            "radial-gradient(circle at 50% 48%, #FFFFFF 0%, #FFFFFF 56%, #F4F8F7 100%)",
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

        {/* Subtle Ambient Teal Glow behind Completed Emblem */}
        <div
          ref={haloRef}
          className="h-52 w-52 sm:h-64 sm:w-64 rounded-full blur-3xl opacity-0 transition-opacity duration-500"
          style={{ background: "rgba(23, 89, 93, 0.11)" }}
        />
      </div>

      {/* Dedicated 3D Perspective Flying Stage at z-[9999] */}
      <div
        role="presentation"
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9999] select-none"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          perspective: "1100px",
          transformStyle: "preserve-3d",
        }}
      >
        {/* 3D Flying Official GSTUCC Logo Stage (Procedural Generation -> 3D Glide & Tilt Corner Dock) */}
        <div
          ref={flyingWrapRef}
          className="pointer-events-none absolute left-1/2 top-1/2 -ml-[72px] -mt-[72px] h-[144px] w-[144px] sm:-ml-[92px] sm:-mt-[92px] sm:h-[184px] sm:w-[184px] overflow-visible"
          style={{ transformStyle: "preserve-3d", willChange: "transform, opacity" }}
        >
        {/* Procedural Vector Generation Layer (Stage 1: Video-Matched Reveal) */}
        <svg
          ref={svgLayerRef}
          viewBox="0 0 512 512"
          overflow="visible"
          className="absolute inset-0 h-full w-full overflow-visible"
        >
          <defs>
            {/* Dynamic Ring Cutout Mask: carves clean transparent gap as arrow crosses lower ring */}
            <mask id="gstucc-ring-cutout-mask" maskUnits="userSpaceOnUse" x="-320" y="-200" width="1152" height="950">
              <rect x="-320" y="-200" width="1152" height="950" fill="white" />
              <g ref={arrowMaskGroupRef} style={{ opacity: 0 }}>
                <path
                  d={OFFICIAL_ARROW_PATH}
                  fill="black"
                  stroke="black"
                  strokeWidth="15"
                  strokeLinejoin="round"
                />
              </g>
            </mask>

            {/* Exact Official Wordmark Clips from gstucc_logo_intro.webp (0 extra image downloads) */}
            <clipPath id="gstucc-clip-gstu">
              <rect x="0" y="372" width="512" height="80" />
            </clipPath>
            <clipPath id="gstucc-clip-career-club">
              <rect x="0" y="452" width="512" height="60" />
            </clipPath>

            {/* Glossy Metallic Highlight Gradient for Studio Polish Sweep */}
            <linearGradient id="gstucc-sheen-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>

            {/* Clip sheen strictly to completed emblem area */}
            <clipPath id="gstucc-emblem-sheen-clip">
              <rect x="40" y="10" width="435" height="352" />
            </clipPath>
          </defs>

          {/* 1. Clockwise Tapered Crescent Dark-Navy Ring */}
          <path
            ref={ringPathRef}
            d=""
            fill="#232A35"
            mask="url(#gstucc-ring-cutout-mask)"
          />

          {/* 2. Swooping Rising Deep-Teal Arrow */}
          <g ref={arrowGroupRef} style={{ opacity: 0 }}>
            <path d={OFFICIAL_ARROW_PATH} fill="#12595C" />
          </g>

          {/* 3. Studio Glossy Highlight Glint across Emblem */}
          <g clipPath="url(#gstucc-emblem-sheen-clip)">
            <rect
              ref={sheenRectRef}
              x="-260"
              y="-40"
              width="130"
              height="440"
              fill="url(#gstucc-sheen-grad)"
              transform="skewX(-22)"
              style={{ opacity: 0 }}
            />
          </g>

          {/* 4. Official "G S T U" Wordmark */}
          <g ref={gstuGroupRef} style={{ opacity: 0 }}>
            <image
              href="/images/brand/gstucc_logo_intro.webp"
              x="0"
              y="0"
              width="512"
              height="512"
              clipPath="url(#gstucc-clip-gstu)"
              preserveAspectRatio="xMidYMid meet"
            />
          </g>

          {/* 5. Official "CAREER CLUB" Wordmark */}
          <g ref={careerClubGroupRef} style={{ opacity: 0 }}>
            <image
              href="/images/brand/gstucc_logo_intro.webp"
              x="0"
              y="0"
              width="512"
              height="512"
              clipPath="url(#gstucc-clip-career-club)"
              preserveAspectRatio="xMidYMid meet"
            />
          </g>
        </svg>

        {/* Unified Crisp Official Logo WebP (Crossfades in right before GPU 3D Glide & Tilt) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={finalLogoImgRef}
          src="/images/brand/gstucc_logo_intro.webp"
          alt="GSTU Career Club"
          width={512}
          height={512}
          fetchPriority="high"
          decoding="sync"
          className="absolute inset-0 h-full w-full object-contain"
          style={{ opacity: 0 }}
        />
        </div>
      </div>
    </>
  );
}
