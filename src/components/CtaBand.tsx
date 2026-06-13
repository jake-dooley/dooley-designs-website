"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import Button from "./Button";
import { CONTACT } from "@/lib/data";

interface CtaBandProps {
  onConsult: () => void;
}

export default function CtaBand({ onConsult }: CtaBandProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Card scales and fades in
      gsap.fromTo(
        cardRef.current,
        { y: 40, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 84%",
          },
        }
      );

      // Heading words stagger
      gsap.fromTo(
        ".cta-word",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.06,
          delay: 0.2,
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 84%",
          },
        }
      );

      // Sub text
      gsap.fromTo(
        ".cta-sub",
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
          delay: 0.45,
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 84%",
          },
        }
      );

      // Buttons
      gsap.fromTo(
        ".cta-btns",
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          ease: "power2.out",
          delay: 0.6,
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 84%",
          },
        }
      );
    },
    { scope: sectionRef }
  );

  const headingWords = "Ready to look like the business you already are?".split(" ");

  return (
    <section
      ref={sectionRef}
      style={{
        paddingBlock: "clamp(20px, 4vw, 40px) var(--section-pad)",
      }}
    >
      <div className="wrap">
        <div
          ref={cardRef}
          style={{
            background: "var(--color-surface-1)",
            borderRadius: "var(--radius-xxl)",
            boxShadow: "var(--elevation-2)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "clamp(40px, 6vw, 72px) 32px",
            opacity: 0,
          }}
        >
          <div
            className="t-caption"
            style={{ textTransform: "uppercase" }}
          >
            Let&apos;s build something
          </div>

          <h2
            style={{
              fontFamily:
                "var(--font-geist-sans, 'Geist', system-ui, sans-serif)",
              fontWeight: 500,
              color: "var(--color-ink)",
              margin: "16px 0 0",
              fontSize: "clamp(32px, 4.6vw, 56px)",
              letterSpacing: "-0.04em",
              lineHeight: 1.0,
              maxWidth: "16ch",
            }}
          >
            {headingWords.map((word, i) => (
              <span
                key={i}
                className="cta-word"
                style={{
                  display: "inline-block",
                  marginRight: "0.2em",
                  opacity: 0,
                }}
              >
                {word}
              </span>
            ))}
          </h2>

          <p
            className="cta-sub t-body-lg"
            style={{
              color: "var(--color-ink-muted)",
              marginTop: 18,
              maxWidth: "46ch",
              opacity: 0,
            }}
          >
            Book a free, no-pressure consult. We&apos;ll talk through your
            business, your goals, and exactly what your website needs to do for
            you.
          </p>

          <div
            className="cta-btns"
            style={{
              display: "flex",
              gap: 12,
              justifyContent: "center",
              marginTop: 28,
              flexWrap: "wrap",
              opacity: 0,
            }}
          >
            <Button variant="primary" size="lg" onClick={onConsult}>
              Book a free consult
            </Button>
            <Button
              variant="secondary"
              size="lg"
              href={"tel:" + CONTACT.phone.replace(/[^0-9]/g, "")}
            >
              Call {CONTACT.phone}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
