"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { EXTRA_UT_PATHS, STATES_DATA } from "@/data/statesData";
import "./IndiaSplitIntro.css";

// Central vertical split axis inside viewBox="-12 -12 636 720" (avoids thin edge slivers across states)
const SPLIT_X = 308;

// Guard against accidental re-trigger on minor React re-renders or client navigation
let hasPlayedSplitIntro = false;

export default function IndiaSplitIntro() {
  const [visible, setVisible] = useState(() => !hasPlayedSplitIntro);
  const overlayRef = useRef(null);
  const backdropRef = useRef(null);
  const stageRef = useRef(null);
  const intactRef = useRef(null);
  const leftHalfRef = useRef(null);
  const rightHalfRef = useRef(null);
  const captionRef = useRef(null);
  const skipBtnRef = useRef(null);
  const tlRef = useRef(null);

  const allRegions = useMemo(() => [...STATES_DATA, ...EXTRA_UT_PATHS], []);

  const finishIntro = () => {
    hasPlayedSplitIntro = true;
    setVisible(false);
  };

  const handleSkip = () => {
    if (tlRef.current) {
      tlRef.current.kill();
      tlRef.current = null;
    }
    if (!overlayRef.current) {
      finishIntro();
      return;
    }
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: "power2.out",
      onComplete: finishIntro,
    });
  };

  useEffect(() => {
    if (!visible || typeof window === "undefined") return;

    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        // Accessible brief fade transition without the full split movement
        gsap.set(backdropRef.current, { opacity: 0 });
        gsap.set(stageRef.current, { opacity: 0 });
        gsap.set(captionRef.current, { opacity: 0 });
        gsap.set(skipBtnRef.current, { opacity: 0 });
        gsap.set(intactRef.current, { opacity: 1 });
        gsap.set([leftHalfRef.current, rightHalfRef.current], { opacity: 0 });

        const rtl = gsap.timeline({ onComplete: finishIntro });
        rtl
          .to([backdropRef.current, stageRef.current, captionRef.current, skipBtnRef.current], {
            opacity: 1,
            duration: 0.45,
            ease: "power2.out",
            delay: 0.65,
          })
          .to(overlayRef.current, {
            opacity: 0,
            duration: 0.55,
            ease: "power2.inOut",
            delay: 0.85,
          });
        tlRef.current = rtl;
        return;
      }

      // Exact SVG X travel distance so inner vertical seam (SPLIT_X=308 at screen center) glides just past viewport edge
      const rect = stageRef.current?.getBoundingClientRect();
      const stageWidthPx = Math.max(180, rect?.width || 560);
      const svgUnitsPerPx = 636 / stageWidthPx;
      const splitTravelSvg = (window.innerWidth * 0.5 + 48) * svgUnitsPerPx;

      // 0–3 seconds: Original interactive CIVIQ homepage starts completely visible underneath
      gsap.set(overlayRef.current, { opacity: 1 });
      gsap.set(backdropRef.current, { opacity: 0 });
      gsap.set(stageRef.current, { opacity: 0, scale: 0.96 });
      gsap.set(captionRef.current, { opacity: 0, y: 10 });
      gsap.set(skipBtnRef.current, { opacity: 0 });
      gsap.set(intactRef.current, { opacity: 1 });
      gsap.set([leftHalfRef.current, rightHalfRef.current], { opacity: 0, x: 0 });

      const tl = gsap.timeline({ onComplete: finishIntro });

      // 3.0 -> 4.0s: Transition smoothly from initial homepage into warm ivory + full India map
      tl.to(backdropRef.current, { opacity: 1, duration: 0.95, ease: "power2.inOut" }, 2.95)
        .to(stageRef.current, { opacity: 1, scale: 1, duration: 0.95, ease: "power2.out" }, 3.05)
        .to(captionRef.current, { opacity: 1, y: 0, duration: 0.75, ease: "power2.out" }, 3.25)
        .to(skipBtnRef.current, { opacity: 1, duration: 0.45, ease: "power1.out" }, 3.0)

        // 4.0 -> 6.0s: Full seamless India silhouette rests clearly centered (no visible gap)
        // 6.0s exact handoff: swap seamless cover to the two precisely aligned clipped geographical halves
        .set(intactRef.current, { opacity: 0 }, 5.98)
        .set([leftHalfRef.current, rightHalfRef.current], { opacity: 1 }, 5.98)

        // 6.0 -> 9.0s: Vertical split — Left India moves left, Right India moves right in smooth 2D sync
        .to(captionRef.current, { opacity: 0, y: 10, duration: 0.45, ease: "power2.in" }, 5.95)
        .to(
          leftHalfRef.current,
          { x: -splitTravelSvg, duration: 3.0, ease: "power2.inOut" },
          6.0
        )
        .to(
          rightHalfRef.current,
          { x: splitTravelSvg, duration: 3.0, ease: "power2.inOut" },
          6.0
        )

        // 6.15 -> 8.55s: Fade warm ivory backdrop gently so live CIVIQ homepage reveals cleanly behind parting halves
        .to(backdropRef.current, { opacity: 0, duration: 2.4, ease: "power2.inOut" }, 6.15)

        // 8.45 -> 9.85s: Fade out split halves smoothly beyond viewport & complete by ~9.9s
        .to(
          [leftHalfRef.current, rightHalfRef.current],
          { opacity: 0, duration: 0.95, ease: "power2.out" },
          8.45
        )
        .to(skipBtnRef.current, { opacity: 0, duration: 0.45, ease: "power1.out" }, 8.6)
        .to(overlayRef.current, { opacity: 0, duration: 0.4, ease: "power1.out" }, 9.45);

      tlRef.current = tl;
    }, overlayRef);

    return () => ctx.revert();
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      className="isplit-overlay"
      role="region"
      aria-label="CIVIQ India Map Split Reveal"
    >
      <div ref={backdropRef} className="isplit-backdrop" style={{ opacity: 0 }} aria-hidden="true" />

      <button
        ref={skipBtnRef}
        type="button"
        onClick={handleSkip}
        className="isplit-skip-btn"
        style={{ opacity: 0 }}
        aria-label="Skip intro animation"
      >
        <span>Skip Intro</span>
        <span aria-hidden="true">&rarr;</span>
      </button>

      <div ref={stageRef} className="isplit-stage" style={{ opacity: 0 }}>
        <svg
          viewBox="-12 -12 636 720"
          className="isplit-svg"
          role="img"
          aria-label="Map of India"
        >
          <defs>
            {/* Subtle Warm Ivory paper tint gradient */}
            <linearGradient id="isplitIvoryFill" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#FFF9F1" />
              <stop offset="100%" stopColor="#F4EADC" />
            </linearGradient>

            {/* Restrained cotton-ivory dot grain */}
            <pattern id="isplitPaperGrain" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="4" cy="6" r="0.55" fill="rgba(113,104,95,0.065)" />
              <circle cx="16" cy="4" r="0.45" fill="rgba(214,154,36,0.06)" />
              <circle cx="10" cy="16" r="0.6" fill="rgba(113,104,95,0.055)" />
              <circle cx="21" cy="20" r="0.5" fill="rgba(113,104,95,0.05)" />
            </pattern>

            {/* Reusable geographic state & territory paths */}
            <g id="isplitIndiaArtwork">
              {/* Layer 1: Thin Indian Gold national outer silhouette outline (inner seams get masked cleanly by Layer 2 fill) */}
              {allRegions.map((reg) => (
                <path
                  key={`outer-${reg.id}`}
                  d={reg.path}
                  fill="none"
                  stroke="#E0A526"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
              ))}
              {/* Layer 2: Warm Ivory paper fill + delicate internal state boundaries */}
              {allRegions.map((reg) => (
                <path
                  key={`base-${reg.id}`}
                  d={reg.path}
                  fill="url(#isplitIvoryFill)"
                  stroke="rgba(196, 152, 68, 0.45)"
                  strokeWidth="0.55"
                  strokeLinejoin="round"
                />
              ))}
              {/* Layer 3: Subtle cotton-ivory grain */}
              {allRegions.map((reg) => (
                <path
                  key={`grain-${reg.id}`}
                  d={reg.path}
                  fill="url(#isplitPaperGrain)"
                  stroke="none"
                />
              ))}
            </g>

            {/* Soft drop shadow silhouette */}
            <g id="isplitIndiaShadow">
              {allRegions.map((reg) => (
                <path key={`sh-${reg.id}`} d={reg.path} fill="rgba(23, 23, 23, 0.08)" />
              ))}
            </g>

            {/* Exact seamless vertical split clips along SPLIT_X = 308 */}
            <clipPath id="isplitClipLeft">
              <rect x="-40" y="-40" width={SPLIT_X + 40} height="800" />
            </clipPath>
            <clipPath id="isplitClipRight">
              <rect x={SPLIT_X} y="-40" width="400" height="800" />
            </clipPath>
          </defs>

          {/* Seamless Intact Map (4.0 -> 6.0s): guarantees zero hairline gap before split */}
          <g ref={intactRef}>
            <g transform="translate(0, 8)">
              <use href="#isplitIndiaShadow" />
            </g>
            <use href="#isplitIndiaArtwork" />
          </g>

          {/* Left Geographical Half (6.0s+): West, North-West & Southern Peninsula */}
          <g ref={leftHalfRef}>
            <g clipPath="url(#isplitClipLeft)">
              <g transform="translate(-2, 8)">
                <use href="#isplitIndiaShadow" />
              </g>
              <use href="#isplitIndiaArtwork" />
            </g>
          </g>

          {/* Right Geographical Half (6.0s+): East, North-East & Andaman Archipelago */}
          <g ref={rightHalfRef}>
            <g clipPath="url(#isplitClipRight)">
              <g transform="translate(2, 8)">
                <use href="#isplitIndiaShadow" />
              </g>
              <use href="#isplitIndiaArtwork" />
            </g>
          </g>
        </svg>
      </div>

      <div ref={captionRef} className="isplit-caption" style={{ opacity: 0 }}>
        <img
          src="/images/civiq-logo.png"
          alt="CIVIQ — Understand India. Decide Better."
          style={{ height: 46, width: "auto", objectFit: "contain", margin: "0 auto 0.5rem", display: "block" }}
        />
        <div className="isplit-kicker">DISCOVER INDIA</div>
        <p className="isplit-tagline">One Nation. Countless Stories.</p>
      </div>
    </div>
  );
}
