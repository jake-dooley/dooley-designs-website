"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import Logo from "./Logo";
import Button from "./Button";
import Icon from "./Icon";
import { NAV_LINKS } from "@/lib/data";

interface NavProps {
  onConsult: () => void;
}

export default function Nav({ onConsult }: NavProps) {
  const navRef = useRef<HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useGSAP(
    () => {
      if (!navRef.current) return;
      const nav = navRef.current;

      ScrollTrigger.create({
        start: "top -12",
        onUpdate: (self) => {
          const scrolled = self.scroll() > 12;
          gsap.to(nav, {
            backgroundColor: scrolled ? "rgba(10,9,8,0.82)" : "rgba(10,9,8,0)",
            backdropFilter: scrolled ? "saturate(140%) blur(14px)" : "saturate(100%) blur(0px)",
            WebkitBackdropFilter: scrolled ? "saturate(140%) blur(14px)" : "saturate(100%) blur(0px)",
            borderBottomColor: scrolled ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0)",
            duration: 0.3,
            ease: "power2.out",
            overwrite: true,
          });
        },
      });
    },
    { scope: navRef }
  );

  return (
    <>
      <nav
        ref={navRef}
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          backgroundColor: "rgba(10,9,8,0)",
          borderBottom: "1px solid rgba(255,255,255,0)",
        }}
      >
        <div
          className="wrap"
          style={{
            height: 72,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
          }}
        >
          <a
            href="#top"
            style={{ textDecoration: "none", display: "inline-flex" }}
            aria-label="Dooley Designs — home"
          >
            <Logo size={32} />
          </a>

          <div
            className="hide-mobile"
            style={{ display: "flex", alignItems: "center", gap: 28 }}
          >
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="t-body-sm"
                style={{
                  color: "var(--color-ink-muted)",
                  textDecoration: "none",
                  transition: "color 120ms ease",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--color-ink)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--color-ink-muted)")
                }
              >
                {l.label}
              </a>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Button variant="primary" size="sm" onClick={onConsult}>
              Book a free consult
            </Button>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              style={{
                display: "none",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "var(--color-ink)",
                padding: 4,
              }}
              className="show-mobile-flex"
            >
              <Icon name={mobileOpen ? "x" : "menu"} size={24} />
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div
            style={{
              borderTop: "1px solid var(--color-hairline-soft)",
              background: "rgba(10,9,8,0.97)",
              backdropFilter: "blur(14px)",
              padding: "16px var(--gutter) 24px",
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="t-body-sm"
                onClick={() => setMobileOpen(false)}
                style={{
                  color: "var(--color-ink-muted)",
                  textDecoration: "none",
                  padding: "12px 4px",
                  borderBottom: "1px solid var(--color-hairline-soft)",
                }}
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      <style>{`
        @media (max-width: 860px) {
          .show-mobile-flex { display: flex !important; }
        }
      `}</style>
    </>
  );
}
