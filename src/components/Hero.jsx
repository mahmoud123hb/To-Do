import React from "react";
import { COLORS } from "../data/constants";

export default function Hero() {
  return (
    <section className="hero-section">
      <h1
        className="hero-title"
        style={{
          fontWeight: 800,
          letterSpacing: "-0.03em",
          margin: 0,
          background: `linear-gradient(135deg, #1E293B, ${COLORS.primary})`,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Stay Organized, Stay Productive
      </h1>
      <p style={{ marginTop: 12, fontSize: 16, color: "#64748B", fontWeight: 500 }}>
        A calm, focused space to plan your day — one task at a time.
      </p>
    </section>
  );
}
