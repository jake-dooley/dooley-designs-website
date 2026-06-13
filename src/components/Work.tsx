"use client";

import { useRef, useState, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import Button from "./Button";
import Icon from "./Icon";
import { PROJECTS, TONE_GRADIENTS } from "@/lib/data";

interface WorkProps {
  onConsult: () => void;
}

function MockupPlaceholder({
  tone,
  label,
}: {
  tone: keyof typeof TONE_GRADIENTS;
  label: string;
}) {
  return (
    <div
      style={{
        background: "var(--color-surface-1)",
        borderRadius: "var(--radius-xl)",
        padding: 14,
        boxShadow: "var(--elevation-2)",
      }}
    >
      {/* Browser chrome */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          padding: "2px 4px 12px",
        }}
      >
        <span
          style={{ width: 9, height: 9, borderRadius: 99, background: "#3a3735" }}
        />
        <span
          style={{ width: 9, height: 9, borderRadius: 99, background: "#3a3735" }}
        />
        <span
          style={{ width: 9, height: 9, borderRadius: 99, background: "#3a3735" }}
        />
        <span
          className="t-micro"
          style={{
            marginLeft: 10,
            padding: "3px 12px",
            borderRadius: 99,
            background: "var(--color-canvas)",
            color: "var(--color-ink-muted)",
          }}
        >
          {label}
        </span>
      </div>
      {/* Gradient mockup */}
      <div
        style={{
          height: 360,
          borderRadius: 12,
          background: TONE_GRADIENTS[tone],
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: 0.85,
        }}
      />
    </div>
  );
}

function PlaceholderFrame({ onConsult }: { onConsult: () => void }) {
  return (
    <div
      style={{
        background: "var(--color-surface-1)",
        borderRadius: "var(--radius-xl)",
        padding: 14,
        boxShadow: "var(--elevation-2)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          padding: "2px 4px 12px",
        }}
      >
        <span style={{ width: 9, height: 9, borderRadius: 99, background: "#3a3735" }} />
        <span style={{ width: 9, height: 9, borderRadius: 99, background: "#3a3735" }} />
        <span style={{ width: 9, height: 9, borderRadius: 99, background: "#3a3735" }} />
        <span
          className="t-micro"
          style={{
            marginLeft: 10,
            padding: "3px 12px",
            borderRadius: 99,
            background: "var(--color-canvas)",
            color: "var(--color-ink-muted)",
          }}
        >
          yourbusiness.com
        </span>
      </div>
      <div
        style={{
          height: 360,
          borderRadius: 12,
          border: "1.5px dashed var(--color-hairline)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          gap: 16,
          padding: 24,
        }}
      >
        <span
          style={{
            width: 52,
            height: 52,
            borderRadius: 99,
            background: "rgba(0,153,255,0.14)",
            color: "var(--color-accent-blue)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon name="plus" size={24} stroke={2} />
        </span>
        <div>
          <div
            style={{
              fontFamily: "var(--font-geist-sans, 'Geist', system-ui, sans-serif)",
              fontSize: 24,
              letterSpacing: "-0.03em",
              color: "var(--color-ink)",
            }}
          >
            Your website here
          </div>
          <p
            className="t-body-sm"
            style={{
              color: "var(--color-ink-muted)",
              marginTop: 8,
              maxWidth: "32ch",
              fontWeight: 400,
            }}
          >
            This spot is open. Let&apos;s make your business the next one in
            the lineup.
          </p>
        </div>
        <Button variant="primary" size="sm" onClick={onConsult}>
          Book a free consult
        </Button>
      </div>
    </div>
  );
}

export default function Work({ onConsult }: WorkProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const prevActive = useRef(active);

  // Crossfade preview on project switch
  useEffect(() => {
    if (!previewRef.current || prevActive.current === active) return;
    prevActive.current = active;

    gsap.fromTo(
      previewRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }
    );
  }, [active]);

  useGSAP(
    () => {
      // Section heading
      gsap.fromTo(
        ".work-heading",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: ".work-heading", start: "top 82%" },
        }
      );

      // Left panel
      gsap.fromTo(
        ".work-left",
        { x: -24, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: ".work-left", start: "top 80%" },
        }
      );

      // Right preview
      gsap.fromTo(
        ".work-right",
        { x: 24, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: ".work-right", start: "top 80%" },
        }
      );
    },
    { scope: sectionRef }
  );

  const p = PROJECTS[active];

  return (
    <section
      ref={sectionRef}
      id="work"
      style={{ paddingBlock: "var(--section-pad)" }}
    >
      <div className="wrap">
        {/* Heading */}
        <div className="work-heading" style={{ maxWidth: "24ch", marginBottom: 48, opacity: 0 }}>
          <div
            className="t-caption"
            style={{ textTransform: "uppercase", marginBottom: 18 }}
          >
            Selected work
          </div>
          <h2
            className="t-display-lg"
            style={{ margin: 0, fontSize: "clamp(38px, 5vw, 58px)" }}
          >
            Sites I&apos;ve built for small businesses
          </h2>
          <p
            className="t-body-sm"
            style={{
              color: "var(--color-ink-muted)",
              marginTop: 16,
              fontWeight: 400,
            }}
          >
            Two spots filled, two open for new clients.
          </p>
        </div>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "0.95fr 1.15fr",
            gap: "clamp(32px, 5vw, 64px)",
            alignItems: "center",
          }}
          className="col-2-responsive"
        >
          {/* Left: project info + switcher */}
          <div className="work-left" style={{ opacity: 0 }}>
            <h3
              style={{
                margin: 0,
                fontFamily: "var(--font-geist-sans, 'Geist', system-ui, sans-serif)",
                fontWeight: 500,
                fontSize: 28,
                letterSpacing: "-0.03em",
                color: "var(--color-ink)",
              }}
            >
              {p.name}
            </h3>
            <div
              style={{ display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap" }}
            >
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="t-micro"
                  style={{
                    padding: "5px 12px",
                    borderRadius: 99,
                    background: p.placeholder
                      ? "rgba(0,153,255,0.14)"
                      : "var(--color-surface-1)",
                    color: p.placeholder
                      ? "var(--color-accent-blue)"
                      : "var(--color-ink-muted)",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
            <p
              className="t-body-lg"
              style={{
                color: "var(--color-ink-muted)",
                marginTop: 18,
                maxWidth: "44ch",
              }}
            >
              {p.blurb}
            </p>

            {/* Project switcher list */}
            <div style={{ marginTop: 30 }}>
              {PROJECTS.map((proj, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    background: "none",
                    border: "none",
                    borderTop: "1px solid var(--color-hairline-soft)",
                    padding: "18px 0",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 16,
                    color:
                      i === active
                        ? "var(--color-ink)"
                        : "var(--color-ink-muted)",
                    transition: "color 120ms ease",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "var(--color-ink)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color =
                      i === active ? "var(--color-ink)" : "var(--color-ink-muted)")
                  }
                >
                  <span
                    style={{
                      fontFamily:
                        "var(--font-geist-sans, 'Geist', system-ui, sans-serif)",
                      fontSize: 21,
                      letterSpacing: "-0.03em",
                      fontWeight: 500,
                      opacity: proj.placeholder ? 0.7 : 1,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 10,
                    }}
                  >
                    {proj.name}
                    {proj.placeholder && (
                      <Icon
                        name="plus"
                        size={16}
                        stroke={2}
                        style={{ color: "var(--color-accent-blue)" }}
                      />
                    )}
                  </span>
                  {proj.placeholder ? (
                    <span
                      className="t-micro"
                      style={{
                        padding: "4px 11px",
                        borderRadius: 99,
                        background: "rgba(0,153,255,0.14)",
                        color: "var(--color-accent-blue)",
                      }}
                    >
                      Available
                    </span>
                  ) : (
                    <Icon
                      name="arrowRight"
                      size={20}
                      style={{
                        opacity: i === active ? 1 : 0.35,
                        transform:
                          i === active ? "none" : "translateX(-4px)",
                        transition: "all 160ms ease",
                        color: "var(--color-ink)",
                      }}
                    />
                  )}
                </button>
              ))}
              <div
                style={{ borderTop: "1px solid var(--color-hairline-soft)" }}
              />
            </div>
          </div>

          {/* Right: preview */}
          <div
            className="work-right"
            ref={previewRef}
            style={{ opacity: 0 }}
          >
            {p.placeholder ? (
              <PlaceholderFrame onConsult={onConsult} />
            ) : (
              <MockupPlaceholder
                tone={p.tone}
                label={
                  p.name.toLowerCase().replace(/[^a-z0-9]+/g, "") + ".com"
                }
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
