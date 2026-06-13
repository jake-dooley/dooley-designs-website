"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import Button from "./Button";
import { CONTACT } from "@/lib/data";

interface AboutProps {
  onConsult: () => void;
}

export default function About({ onConsult }: AboutProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const photoWrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Photo: clip-path reveal from bottom
      gsap.fromTo(
        ".about-photo-clip",
        { clipPath: "inset(100% 0 0 0)", opacity: 0 },
        {
          clipPath: "inset(0% 0 0 0)",
          opacity: 1,
          duration: 1.1,
          ease: "power4.inOut",
          scrollTrigger: {
            trigger: ".about-photo-clip",
            start: "top 80%",
          },
        }
      );

      // Ghost border slides in with delay
      gsap.fromTo(
        ".about-ghost",
        { x: 8, y: 8, opacity: 0 },
        {
          x: 18,
          y: 18,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          delay: 0.3,
          scrollTrigger: {
            trigger: ".about-photo-clip",
            start: "top 80%",
          },
        }
      );

      // Text content stagger
      gsap.fromTo(
        ".about-text-block",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: ".about-copy",
            start: "top 82%",
          },
        }
      );

      // Buttons
      gsap.fromTo(
        ".about-btns",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          delay: 0.3,
          scrollTrigger: {
            trigger: ".about-copy",
            start: "top 82%",
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      style={{ paddingBlock: "var(--section-pad)" }}
    >
      <div
        className="wrap col-2-responsive"
        style={{
          display: "grid",
          gridTemplateColumns: "0.8fr 1.2fr",
          gap: "clamp(36px, 6vw, 80px)",
          alignItems: "center",
        }}
      >
        {/* Photo column */}
        <div ref={photoWrapRef} style={{ position: "relative" }}>
          {/* Ghost border */}
          <div
            className="about-ghost"
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              border: "1px solid var(--color-hairline)",
              borderRadius: "var(--radius-xl)",
              opacity: 0,
            }}
          />

          {/* Photo placeholder with clip-path */}
          <div
            className="about-photo-clip"
            style={{
              width: "100%",
              aspectRatio: "3 / 4",
              borderRadius: "var(--radius-xl)",
              background:
                "linear-gradient(160deg, var(--color-surface-2) 0%, var(--color-surface-1) 100%)",
              position: "relative",
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: 0,
            }}
          >
            {/* Initials placeholder */}
            <div
              style={{
                width: 96,
                height: 96,
                borderRadius: "var(--radius-full)",
                background: "var(--color-surface-2)",
                border: "1px solid var(--color-hairline)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-geist-sans, 'Geist', system-ui, sans-serif)",
                fontWeight: 500,
                fontSize: 32,
                letterSpacing: "-0.03em",
                color: "var(--color-ink-muted)",
              }}
            >
              JD
            </div>
          </div>
        </div>

        {/* Copy column */}
        <div className="about-copy">
          <h2
            className="about-text-block t-display-md"
            style={{
              margin: 0,
              fontSize: "clamp(26px, 3vw, 34px)",
              lineHeight: 1.18,
              opacity: 0,
            }}
          >
            I&apos;m Jake Dooley — an independent website designer working out of
            Wilmington, North Carolina.
          </h2>

          <div
            style={{
              marginTop: 24,
              display: "flex",
              flexDirection: "column",
              gap: 16,
              maxWidth: "58ch",
            }}
          >
            {[
              "I started Dooley Designs on a simple idea: small businesses deserve websites that look every bit as sharp as the big brands they compete with — without the agency overhead.",
              "Because it's just me, you work with the same person who designs, builds, and maintains your site. That means it's efficient, it's personal, and every decision is tailored to your business — not a template and not a committee.",
              "My mission is to help small and local businesses grow their audience and look established online with a modern, fast, genuinely well-made website.",
            ].map((text, i) => (
              <p
                key={i}
                className="about-text-block t-body-lg"
                style={{
                  color: "var(--color-ink-muted)",
                  margin: 0,
                  opacity: 0,
                }}
              >
                {text}
              </p>
            ))}
          </div>

          <div
            className="about-btns"
            style={{
              display: "flex",
              gap: 12,
              marginTop: 30,
              flexWrap: "wrap",
              opacity: 0,
            }}
          >
            <Button variant="primary" onClick={onConsult}>
              Book a free consult
            </Button>
            <Button variant="secondary" href={"mailto:" + CONTACT.email}>
              Email me
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
