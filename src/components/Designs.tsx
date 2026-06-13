"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import Icon from "./Icon";
import { DESIGNS, TONE_GRADIENTS } from "@/lib/data";

export default function Designs() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const count = DESIGNS.length;

  useGSAP(
    () => {
      // Section heading
      gsap.fromTo(
        ".designs-heading",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".designs-heading",
            start: "top 82%",
          },
        }
      );

      // Cards stagger in
      gsap.fromTo(
        ".design-card",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: ".designs-track",
            start: "top 82%",
          },
        }
      );
    },
    { scope: sectionRef }
  );

  const getCardW = () => {
    const el = trackRef.current;
    if (!el) return 440;
    const first = el.querySelector(".design-card") as HTMLElement | null;
    const gap = 20;
    return first ? first.getBoundingClientRect().width + gap : 440;
  };

  const go = (dir: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * getCardW(), behavior: "smooth" });
  };

  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    setIdx(Math.min(count - 1, Math.round(el.scrollLeft / getCardW())));
  };

  return (
    <section
      ref={sectionRef}
      id="designs"
      style={{
        paddingBlock: "var(--section-pad)",
        background: "var(--color-surface-1)",
      }}
    >
      <div className="wrap">
        {/* Header row */}
        <div
          className="designs-heading"
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 20,
            flexWrap: "wrap",
            opacity: 0,
          }}
        >
          <div style={{ maxWidth: "22ch" }}>
            <div
              className="t-caption"
              style={{ textTransform: "uppercase", marginBottom: 18 }}
            >
              Designed to convert
            </div>
            <h2
              className="t-display-lg"
              style={{ margin: 0, fontSize: "clamp(36px, 4.6vw, 56px)" }}
            >
              Creative work, made to sell
            </h2>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span
              className="t-body-sm"
              style={{
                color: "var(--color-ink-muted)",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {String(idx + 1).padStart(2, "0")} /{" "}
              {String(count).padStart(2, "0")}
            </span>
            <div style={{ display: "flex", gap: 10 }}>
              <ArrowBtn dir={-1} onClick={() => go(-1)} disabled={idx === 0} />
              <ArrowBtn
                dir={1}
                onClick={() => go(1)}
                disabled={idx >= count - 1}
              />
            </div>
          </div>
        </div>

        {/* Carousel track */}
        <div
          ref={trackRef}
          onScroll={onScroll}
          className="designs-track no-scrollbar"
          style={{
            display: "flex",
            gap: 20,
            marginTop: 40,
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            paddingBottom: 8,
          }}
        >
          {DESIGNS.map((d, i) => (
            <div
              key={d.title}
              className="design-card"
              style={{
                flex: "0 0 clamp(280px, 38vw, 420px)",
                scrollSnapAlign: "start",
                opacity: 0,
              }}
            >
              {/* Card image area */}
              <div
                style={{
                  background: "var(--color-surface-2)",
                  borderRadius: "var(--radius-xl)",
                  padding: 14,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    aspectRatio: "4 / 3",
                    borderRadius: 12,
                    background: TONE_GRADIENTS[d.tone],
                    opacity: 0.75,
                    transition: "opacity 200ms ease",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLDivElement).style.opacity = "1")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLDivElement).style.opacity = "0.75")
                  }
                />
              </div>

              {/* Card label */}
              <div style={{ marginTop: 16 }}>
                <h3
                  className="t-headline"
                  style={{ margin: 0, fontWeight: 600, fontSize: 18 }}
                >
                  {d.title}
                </h3>
                <p
                  className="t-body-sm"
                  style={{
                    color: "var(--color-ink-muted)",
                    marginTop: 6,
                    fontWeight: 400,
                  }}
                >
                  {d.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ArrowBtn({
  dir,
  onClick,
  disabled,
}: {
  dir: number;
  onClick: () => void;
  disabled: boolean;
}) {
  return (
    <button
      aria-label={dir < 0 ? "Previous" : "Next"}
      onClick={onClick}
      disabled={disabled}
      style={{
        width: 44,
        height: 44,
        borderRadius: "var(--radius-full)",
        background: "var(--color-surface-2)",
        border: "1px solid var(--color-hairline-soft)",
        cursor: disabled ? "not-allowed" : "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "var(--color-ink)",
        opacity: disabled ? 0.35 : 1,
        transition: "background 150ms ease, opacity 150ms ease",
      }}
      onMouseEnter={(e) => {
        if (!disabled)
          (e.currentTarget as HTMLButtonElement).style.background =
            "var(--color-hairline)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLButtonElement).style.background =
          "var(--color-surface-2)";
      }}
    >
      <Icon name={dir < 0 ? "arrowLeft" : "arrowRight"} size={20} />
    </button>
  );
}
