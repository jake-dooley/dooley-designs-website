"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import Icon from "./Icon";
import { FAQS } from "@/lib/data";

function FaqItem({
  item,
  open,
  onToggle,
  index,
}: {
  item: (typeof FAQS)[0];
  open: boolean;
  onToggle: () => void;
  index: number;
}) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  // GSAP height animation for accordion
  useGSAP(
    () => {
      const body = bodyRef.current;
      const inner = innerRef.current;
      if (!body || !inner) return;

      if (open) {
        const h = inner.scrollHeight;
        gsap.fromTo(
          body,
          { height: 0 },
          { height: h, duration: 0.35, ease: "power2.out" }
        );
      } else {
        gsap.to(body, { height: 0, duration: 0.28, ease: "power2.in" });
      }
    },
    { dependencies: [open] }
  );

  return (
    <div style={{ borderBottom: "1px solid var(--color-hairline-soft)" }}>
      <button
        onClick={onToggle}
        style={{
          width: "100%",
          background: "none",
          border: "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 18,
          padding: "22px 0",
          textAlign: "left",
          color: "var(--color-ink)",
        }}
        aria-expanded={open}
      >
        <span
          style={{
            fontFamily: "var(--font-inter, 'Inter', system-ui, sans-serif)",
            fontSize: 17,
            fontWeight: 500,
            letterSpacing: "-0.02em",
            color: "var(--color-ink)",
          }}
        >
          {item.q}
        </span>
        <span
          style={{
            width: 30,
            height: 30,
            flexShrink: 0,
            borderRadius: 99,
            background: open ? "var(--color-primary)" : "var(--color-surface-1)",
            color: open ? "var(--color-on-primary)" : "var(--color-ink)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "background 140ms ease, color 140ms ease",
          }}
        >
          <Icon name={open ? "minus" : "plus"} size={16} stroke={2} />
        </span>
      </button>

      <div ref={bodyRef} style={{ overflow: "hidden", height: 0 }}>
        <div ref={innerRef}>
          <p
            className="t-body"
            style={{
              color: "var(--color-ink-muted)",
              margin: 0,
              paddingBottom: 22,
              maxWidth: "52ch",
              fontSize: 15,
            }}
          >
            {item.a}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Faq() {
  const sectionRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number>(0);

  useGSAP(
    () => {
      // Heading
      gsap.fromTo(
        ".faq-heading",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".faq-heading",
            start: "top 82%",
          },
        }
      );

      // Grid columns stagger
      gsap.fromTo(
        ".faq-col",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: ".faq-grid",
            start: "top 82%",
          },
        }
      );
    },
    { scope: sectionRef }
  );

  const cols = [FAQS.slice(0, 3), FAQS.slice(3, 6)];
  let counter = -1;

  return (
    <section
      ref={sectionRef}
      id="faq"
      style={{ paddingBlock: "var(--section-pad)" }}
    >
      <div className="wrap">
        <h2
          className="faq-heading t-display-lg"
          style={{
            margin: "0 auto",
            textAlign: "center",
            fontSize: "clamp(36px, 5vw, 60px)",
            maxWidth: "16ch",
            opacity: 0,
          }}
        >
          Frequently asked questions
        </h2>

        <div
          className="faq-grid col-2-responsive"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(28px, 5vw, 64px)",
            marginTop: 56,
          }}
        >
          {cols.map((col, c) => (
            <div key={c} className="faq-col" style={{ opacity: 0 }}>
              {col.map((item) => {
                counter += 1;
                const idx = counter;
                return (
                  <FaqItem
                    key={item.q}
                    item={item}
                    open={open === idx}
                    onToggle={() => setOpen(open === idx ? -1 : idx)}
                    index={idx}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
