"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import Button from "./Button";
import Icon from "./Icon";
import { SERVICES } from "@/lib/data";

interface ServicesProps {
  onConsult: () => void;
}

export default function Services({ onConsult }: ServicesProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Intro column fade in
      gsap.fromTo(
        ".services-intro",
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".services-intro",
            start: "top 80%",
          },
        }
      );

      // Service rows stagger in
      gsap.fromTo(
        ".service-row",
        { x: 30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: ".services-list",
            start: "top 80%",
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="services"
      style={{ paddingBlock: "var(--section-pad)" }}
    >
      <div
        className="wrap col-2-responsive"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(260px, 0.85fr) 1.4fr",
          gap: "clamp(36px, 6vw, 80px)",
          alignItems: "start",
        }}
      >
        {/* Sticky intro */}
        <div
          className="services-intro sticky-intro"
          style={{ position: "sticky", top: 96, opacity: 0 }}
        >
          <div
            className="t-caption"
            style={{ textTransform: "uppercase", marginBottom: 18 }}
          >
            What I do
          </div>
          <h2
            className="t-display-lg"
            style={{ margin: 0, fontSize: "clamp(40px, 5.2vw, 62px)" }}
          >
            My services
          </h2>
          <p
            className="t-body-lg"
            style={{
              color: "var(--color-ink-muted)",
              marginTop: 20,
              maxWidth: "34ch",
            }}
          >
            Everything a small business needs to look great online — designed,
            built, hosted, and cared for by one person. Pick a piece or the
            whole thing.
          </p>
          <div style={{ marginTop: 26 }}>
            <Button variant="primary" onClick={onConsult}>
              Book a free consult
            </Button>
          </div>
        </div>

        {/* Services list */}
        <div className="services-list">
          {SERVICES.map((s, i) => (
            <div
              key={s.title}
              className="service-row"
              style={{
                display: "grid",
                gridTemplateColumns: "auto 1fr",
                gap: 22,
                paddingBlock: 26,
                borderTop:
                  i === 0
                    ? "none"
                    : "1px solid var(--color-hairline-soft)",
                alignItems: "start",
                opacity: 0,
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: "var(--radius-md)",
                  background: "var(--color-surface-1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--color-ink)",
                  flexShrink: 0,
                }}
              >
                <Icon name={s.icon} size={24} />
              </div>
              <div>
                <h3
                  style={{
                    margin: 0,
                    fontFamily: "var(--font-inter, 'Inter', system-ui, sans-serif)",
                    fontWeight: 500,
                    fontSize: 22,
                    letterSpacing: "-0.02em",
                    color: "var(--color-ink)",
                  }}
                >
                  {s.title}
                </h3>
                <p
                  className="t-body"
                  style={{
                    color: "var(--color-ink-muted)",
                    marginTop: 8,
                    maxWidth: "58ch",
                    fontSize: 15.5,
                  }}
                >
                  {s.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
