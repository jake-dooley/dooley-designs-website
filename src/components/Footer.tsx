"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import Logo from "./Logo";
import Button from "./Button";
import { CONTACT } from "@/lib/data";

interface FooterProps {
  onConsult: () => void;
}

export default function Footer({ onConsult }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".footer-col",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: ".footer-grid",
            start: "top 88%",
          },
        }
      );
    },
    { scope: footerRef }
  );

  return (
    <footer
      ref={footerRef}
      style={{ borderTop: "1px solid var(--color-hairline-soft)" }}
    >
      <div
        className="footer-grid wrap"
        style={{
          paddingBlock: "clamp(48px, 7vw, 80px)",
          display: "grid",
          gridTemplateColumns: "1.4fr 1fr 1fr",
          gap: "clamp(32px, 5vw, 64px)",
        }}
      >
        {/* Brand column */}
        <div className="footer-col" style={{ maxWidth: "34ch", opacity: 0 }}>
          <Logo size={32} />
          <p
            className="t-body-sm"
            style={{
              color: "var(--color-ink-muted)",
              marginTop: 18,
              fontWeight: 400,
            }}
          >
            Premium websites for small businesses — designed, built, hosted,
            and cared for by one person. Based in Wilmington, NC. Working with
            clients anywhere.
          </p>
          <div style={{ marginTop: 22 }}>
            <Button variant="secondary" onClick={onConsult}>
              Book a free consult
            </Button>
          </div>
        </div>

        {/* Nav column */}
        <div className="footer-col" style={{ opacity: 0 }}>
          <div
            className="t-micro"
            style={{ textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 16 }}
          >
            Menu
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {(
              [
                ["Home", "#top"],
                ["Services", "#services"],
                ["Work", "#work"],
                ["About", "#about"],
                ["FAQs", "#faq"],
                ["Contact", "#contact"],
              ] as const
            ).map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="t-body-sm"
                style={{
                  color: "var(--color-ink-muted)",
                  textDecoration: "none",
                  fontWeight: 400,
                  transition: "color 120ms ease",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--color-ink)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--color-ink-muted)")
                }
              >
                {label}
              </a>
            ))}
          </div>
        </div>

        {/* Contact column */}
        <div className="footer-col" style={{ opacity: 0 }}>
          <div
            className="t-micro"
            style={{ textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 16 }}
          >
            Contact
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <a
              href={"mailto:" + CONTACT.email}
              className="t-body-sm"
              style={{
                color: "var(--color-ink-muted)",
                textDecoration: "none",
                fontWeight: 400,
                transition: "color 120ms ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--color-ink)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--color-ink-muted)")
              }
            >
              {CONTACT.email}
            </a>
            <a
              href={"tel:" + CONTACT.phone.replace(/[^0-9]/g, "")}
              className="t-body-sm"
              style={{
                color: "var(--color-ink-muted)",
                textDecoration: "none",
                fontWeight: 400,
                transition: "color 120ms ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--color-ink)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--color-ink-muted)")
              }
            >
              {CONTACT.phone}
            </a>
            <span
              className="t-body-sm"
              style={{ color: "var(--color-ink-muted)", fontWeight: 400 }}
            >
              {CONTACT.location}
            </span>
          </div>
        </div>
      </div>

      <div style={{ borderTop: "1px solid var(--color-hairline-soft)" }}>
        <div
          className="wrap"
          style={{
            paddingBlock: 22,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            flexWrap: "wrap",
          }}
        >
          <span className="t-micro" style={{ color: "var(--color-ink-muted)" }}>
            © 2026 Dooley Designs · All rights reserved
          </span>
          <span className="t-micro" style={{ color: "var(--color-ink-muted)" }}>
            Designed &amp; built by Jake Dooley
          </span>
        </div>
      </div>
    </footer>
  );
}
