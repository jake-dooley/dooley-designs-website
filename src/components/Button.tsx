"use client";

import React from "react";

interface ButtonProps {
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

const SIZE_STYLES = {
  sm: { padding: "9px 18px", fontSize: 13, fontWeight: 500 },
  md: { padding: "11px 22px", fontSize: 14, fontWeight: 500 },
  lg: { padding: "14px 28px", fontSize: 15, fontWeight: 500 },
};

export default function Button({
  variant = "primary",
  size = "md",
  href,
  onClick,
  type = "button",
  disabled,
  children,
  className,
  style,
}: ButtonProps) {
  const sizeStyle = SIZE_STYLES[size];

  const baseStyle: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: "var(--radius-pill)",
    cursor: disabled ? "not-allowed" : "pointer",
    textDecoration: "none",
    border: "none",
    transition: "opacity 150ms ease, transform 150ms ease, box-shadow 150ms ease",
    letterSpacing: "-0.014em",
    fontFamily: "inherit",
    whiteSpace: "nowrap",
    opacity: disabled ? 0.5 : 1,
    ...sizeStyle,
  };

  const variantStyle: React.CSSProperties =
    variant === "primary"
      ? {
          background: "var(--color-primary)",
          color: "var(--color-on-primary)",
        }
      : {
          background: "var(--color-surface-1)",
          color: "var(--color-ink)",
          boxShadow: "inset 0 0 0 1px var(--color-hairline)",
        };

  const combinedStyle = { ...baseStyle, ...variantStyle, ...style };

  const handleMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
    if (disabled) return;
    (e.currentTarget as HTMLElement).style.opacity = "0.88";
    (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)";
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    (e.currentTarget as HTMLElement).style.opacity = "1";
    (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLElement>) => {
    (e.currentTarget as HTMLElement).style.transform = "translateY(0) scale(0.98)";
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLElement>) => {
    (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)";
  };

  const events = { onMouseEnter: handleMouseEnter, onMouseLeave: handleMouseLeave, onMouseDown: handleMouseDown, onMouseUp: handleMouseUp };

  if (href) {
    return (
      <a href={href} style={combinedStyle} className={className} {...events}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={combinedStyle}
      className={className}
      {...events}
    >
      {children}
    </button>
  );
}
