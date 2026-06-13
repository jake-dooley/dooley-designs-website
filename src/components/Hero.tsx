"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import Button from "./Button";
import Icon from "./Icon";

interface HeroProps {
  onConsult: () => void;
  onWork: () => void;
}

const LINE_1_WORDS = ["I'm", "Jake", "Dooley,"];
const LINE_2_WORDS = ["website", "designer."];

export default function Hero({ onConsult, onWork }: HeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Badge slides down
      tl.fromTo(
        ".hero-badge",
        { y: -16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 }
      );

      // Word-mask reveal for headline line 1
      tl.fromTo(
        ".hero-word-l1 .word-inner",
        { yPercent: 110 },
        { yPercent: 0, duration: 0.75, stagger: 0.09 },
        "-=0.3"
      );

      // Word-mask reveal for headline line 2 (muted)
      tl.fromTo(
        ".hero-word-l2 .word-inner",
        { yPercent: 110 },
        { yPercent: 0, duration: 0.75, stagger: 0.09 },
        "-=0.55"
      );

      // Subtext
      tl.fromTo(
        ".hero-sub",
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65 },
        "-=0.35"
      );

      // Buttons
      tl.fromTo(
        ".hero-btns",
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55 },
        "-=0.35"
      );

      // Stats stagger
      tl.fromTo(
        ".hero-stat",
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1 },
        "-=0.25"
      );

      // Ambient glow pulsing (subtle, continuous)
      if (glowRef.current) {
        gsap.to(glowRef.current, {
          opacity: 0.6,
          scale: 1.06,
          duration: 3.5,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay: 1.5,
        });
      }
    },
    { scope: containerRef }
  );

  return (
    <header
      ref={containerRef}
      id="top"
      style={{
        position: "relative",
        overflow: "hidden",
        paddingBlock: "clamp(72px, 12vh, 132px) clamp(56px, 9vh, 104px)",
      }}
    >
      {/* Ambient background glow */}
      <div
        ref={glowRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(60% 55% at 50% 38%, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.03) 38%, rgba(10,9,8,0) 72%)",
          pointerEvents: "none",
          transformOrigin: "50% 38%",
        }}
      />

      <div
        className="wrap"
        style={{ position: "relative", textAlign: "center" }}
      >
        {/* Badge */}
        <div
          className="hero-badge"
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: 26,
            opacity: 0,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              background: "var(--color-surface-2)",
              borderRadius: "var(--radius-pill)",
              padding: "8px 16px",
              color: "var(--color-ink-muted)",
            }}
          >
            <Icon name="pin" size={13} stroke={1.8} />
            <span className="t-caption" style={{ letterSpacing: "0.04em" }}>
              Wilmington, NC · Website design studio
            </span>
          </div>
        </div>

        {/* Headline */}
        <h1
          style={{
            margin: 0,
            fontFamily: "var(--font-geist-sans, 'Geist', system-ui, sans-serif)",
            fontWeight: 500,
            fontSize: "clamp(46px, 8.2vw, 102px)",
            letterSpacing: "-0.05em",
            lineHeight: 0.92,
          }}
        >
          <span
            style={{ display: "block", marginBottom: "0.12em" }}
            aria-label="I'm Jake Dooley,"
          >
            {LINE_1_WORDS.map((word, i) => (
              <span
                key={i}
                className="word-mask hero-word-l1"
                style={{ marginRight: "0.22em" }}
              >
                <span className="word-inner">{word}</span>
              </span>
            ))}
          </span>
          <span
            style={{
              display: "block",
              color: "var(--color-ink-muted)",
            }}
            aria-label="website designer."
          >
            {LINE_2_WORDS.map((word, i) => (
              <span
                key={i}
                className="word-mask hero-word-l2"
                style={{ marginRight: "0.22em" }}
              >
                <span className="word-inner">{word}</span>
              </span>
            ))}
          </span>
        </h1>

        {/* Subtext */}
        <p
          className="hero-sub t-body-lg"
          style={{
            color: "var(--color-ink-muted)",
            maxWidth: "54ch",
            margin: "26px auto 0",
            fontSize: "clamp(16px, 1.5vw, 19px)",
            opacity: 0,
          }}
        >
          I design and build fast, modern websites for small businesses —
          premium work and personal service from one person who actually picks
          up the phone. No agencies, no runaround.
        </p>

        {/* Buttons */}
        <div
          className="hero-btns"
          style={{
            display: "flex",
            gap: 12,
            justifyContent: "center",
            marginTop: 34,
            flexWrap: "wrap",
            opacity: 0,
          }}
        >
          <Button variant="primary" size="lg" onClick={onConsult}>
            Book a free consult
          </Button>
          <Button variant="secondary" size="lg" onClick={onWork}>
            See my work
          </Button>
        </div>

        {/* Stats */}
        <div
          style={{
            display: "flex",
            gap: "clamp(20px, 4vw, 44px)",
            justifyContent: "center",
            marginTop: 52,
            flexWrap: "wrap",
          }}
        >
          {(
            [
              ["Personal", "one designer, start to finish"],
              ["Fast", "live in 2–4 days"],
              ["Cared for", "hosting & updates handled"],
            ] as const
          ).map(([big, small]) => (
            <div
              key={big}
              className="hero-stat"
              style={{ textAlign: "center", maxWidth: 200, opacity: 0 }}
            >
              <div
                style={{
                  fontFamily:
                    "var(--font-geist-sans, 'Geist', system-ui, sans-serif)",
                  fontWeight: 500,
                  fontSize: 20,
                  letterSpacing: "-0.04em",
                  color: "var(--color-ink)",
                }}
              >
                {big}
              </div>
              <div className="t-caption" style={{ marginTop: 4 }}>
                {small}
              </div>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
