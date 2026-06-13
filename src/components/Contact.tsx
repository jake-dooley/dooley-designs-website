"use client";

import { forwardRef, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import Button from "./Button";
import Icon from "./Icon";
import { CONTACT } from "@/lib/data";

function Field({
  label,
  value,
  onChange,
  type = "text",
  area = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  area?: boolean;
}) {
  const [focused, setFocused] = useState(false);

  const common = {
    value,
    onChange: (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => onChange(e.target.value),
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    placeholder: label,
    style: {
      width: "100%",
      boxSizing: "border-box" as const,
      background: "var(--color-surface-1)",
      border: "none",
      borderRadius: "var(--radius-md)",
      padding: "14px 16px",
      color: "var(--color-ink)",
      fontFamily: "inherit",
      fontSize: 15,
      letterSpacing: "-0.01em",
      fontFeatureSettings: "var(--font-features-body)",
      outline: "none",
      boxShadow: focused ? "var(--focus-ring)" : "none",
      transition: "box-shadow 120ms ease",
      resize: "vertical" as const,
    },
  };

  if (area) {
    return <textarea rows={4} {...common} />;
  }
  return <input type={type} {...common} />;
}

const Contact = forwardRef<HTMLElement>((_, ref) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    business: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const set = (k: keyof typeof form) => (v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const socials = [
    { name: "instagram", href: "#contact" },
    { name: "linkedin", href: "#contact" },
    { name: "facebook", href: "#contact" },
    { name: "mail", href: "mailto:" + CONTACT.email },
  ] as const;

  useGSAP(
    () => {
      gsap.fromTo(
        ".contact-info",
        { x: -28, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact-info",
            start: "top 82%",
          },
        }
      );

      gsap.fromTo(
        ".contact-form",
        { x: 28, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact-form",
            start: "top 82%",
          },
        }
      );

      gsap.fromTo(
        ".contact-detail",
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          ease: "power2.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: ".contact-info",
            start: "top 80%",
          },
        }
      );
    },
    { scope: sectionRef }
  );

  const combinedRef = (el: HTMLElement | null) => {
    (sectionRef as React.MutableRefObject<HTMLElement | null>).current = el;
    if (typeof ref === "function") ref(el);
    else if (ref) (ref as React.MutableRefObject<HTMLElement | null>).current = el;
  };

  return (
    <section
      ref={combinedRef}
      id="contact"
      style={{
        paddingBlock: "var(--section-pad)",
        background: "var(--color-surface-1)",
      }}
    >
      <div
        className="wrap col-2-responsive"
        style={{
          display: "grid",
          gridTemplateColumns: "0.9fr 1.1fr",
          gap: "clamp(36px, 6vw, 80px)",
          alignItems: "start",
        }}
      >
        {/* Left: contact info */}
        <div className="contact-info" style={{ opacity: 0 }}>
          <div
            className="t-caption"
            style={{ textTransform: "uppercase", marginBottom: 16 }}
          >
            Contact me
          </div>
          <h2
            className="t-display-lg"
            style={{ margin: 0, fontSize: "clamp(40px, 5vw, 60px)" }}
          >
            Get in touch
          </h2>
          <p
            className="t-body-lg"
            style={{
              color: "var(--color-ink-muted)",
              marginTop: 18,
              maxWidth: "38ch",
            }}
          >
            Tell me a little about your business and what you&apos;re after. I
            read every message myself and reply within a day.
          </p>

          <div
            style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 32 }}
          >
            {(
              [
                ["mail", "Email", CONTACT.email, "mailto:" + CONTACT.email],
                [
                  "phone",
                  "Phone",
                  CONTACT.phone,
                  "tel:" + CONTACT.phone.replace(/[^0-9]/g, ""),
                ],
                ["pin", "Based in", CONTACT.location, null],
              ] as const
            ).map(([icon, label, val, href]) => (
              <div
                key={label}
                className="contact-detail"
                style={{ display: "flex", alignItems: "center", gap: 14, opacity: 0 }}
              >
                <span
                  style={{
                    width: 42,
                    height: 42,
                    flexShrink: 0,
                    borderRadius: 99,
                    background: "var(--color-surface-2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--color-ink)",
                  }}
                >
                  <Icon name={icon} size={19} />
                </span>
                <div>
                  <div
                    className="t-micro"
                    style={{ textTransform: "uppercase", letterSpacing: "0.06em" }}
                  >
                    {label}
                  </div>
                  {href ? (
                    <a
                      href={href}
                      className="t-body"
                      style={{ color: "var(--color-ink)", textDecoration: "none" }}
                    >
                      {val}
                    </a>
                  ) : (
                    <div className="t-body" style={{ color: "var(--color-ink)" }}>
                      {val}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: 10, marginTop: 30 }}>
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                aria-label={s.name}
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 99,
                  background: "var(--color-surface-2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--color-ink)",
                  textDecoration: "none",
                  transition: "background 150ms ease",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.background =
                    "var(--color-hairline)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.background =
                    "var(--color-surface-2)")
                }
              >
                <Icon name={s.name} size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Right: form */}
        <div
          className="contact-form"
          style={{
            background: "var(--color-canvas)",
            borderRadius: "var(--radius-xl)",
            padding: "clamp(22px, 3vw, 32px)",
            opacity: 0,
          }}
        >
          {sent ? (
            <div style={{ textAlign: "center", paddingBlock: 48 }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  margin: "0 auto 20px",
                  borderRadius: 99,
                  background: "rgba(34,197,94,0.14)",
                  color: "var(--color-success)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon name="check" size={28} stroke={2.2} />
              </div>
              <h3
                style={{
                  margin: 0,
                  fontWeight: 500,
                  fontSize: 20,
                  letterSpacing: "-0.02em",
                }}
              >
                Thanks — message received.
              </h3>
              <p
                className="t-body"
                style={{ color: "var(--color-ink-muted)", marginTop: 10 }}
              >
                I&apos;ll get back to you within a day at{" "}
                {form.email || "your email"}.
              </p>
              <div style={{ marginTop: 22 }}>
                <Button variant="secondary" onClick={() => setSent(false)}>
                  Send another
                </Button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}
            >
              <Field
                label="Full name"
                value={form.name}
                onChange={set("name")}
              />
              <Field
                label="Email address"
                type="email"
                value={form.email}
                onChange={set("email")}
              />
              <Field
                label="Phone number"
                value={form.phone}
                onChange={set("phone")}
              />
              <Field
                label="Your business"
                value={form.business}
                onChange={set("business")}
              />
              <div style={{ gridColumn: "1 / -1" }}>
                <Field
                  label="What do you need? Tell me about your project."
                  value={form.message}
                  onChange={set("message")}
                  area
                />
              </div>
              <div
                style={{
                  gridColumn: "1 / -1",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 16,
                  marginTop: 4,
                  flexWrap: "wrap",
                }}
              >
                <span
                  className="t-micro"
                  style={{ color: "var(--color-ink-muted)" }}
                >
                  Free consult · no obligation
                </span>
                <Button variant="primary" size="lg" type="submit">
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                    Send message <Icon name="arrowRight" size={18} />
                  </span>
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
});

Contact.displayName = "Contact";
export default Contact;
