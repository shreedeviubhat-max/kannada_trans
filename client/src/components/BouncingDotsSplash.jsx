import React, { useEffect } from "react";

export default function BouncingDotsSplash({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  const dots = [
    { color: "#ef4444", delay: "0s" },     // Red
    { color: "#22c55e", delay: "0.15s" },  // Green
    { color: "#eab308", delay: "0.3s" },   // Yellow
    { color: "#3b82f6", delay: "0.45s" },  // Blue
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#eef2ff",
        backgroundImage: `
          radial-gradient(at 20% 25%, rgba(167, 139, 250, 0.25) 0px, transparent 55%),
          radial-gradient(at 80% 75%, rgba(30, 58, 138, 0.18) 0px, transparent 55%)
        `,
        gap: "28px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
        {dots.map((dot, idx) => (
          <span
            key={idx}
            className="bouncing-dot"
            style={{
              backgroundColor: dot.color,
              animationDelay: dot.delay,
              boxShadow: `0 8px 20px ${dot.color}55`,
            }}
          />
        ))}
      </div>

      <p
        style={{
          fontSize: "18px",
          fontWeight: "600",
          color: "#1e3a8a",
          letterSpacing: "0.5px",
        }}
      >
        ಕಲಿ ಕನ್ನಡ, ನಲಿ ಕನ್ನಡದಿ...
      </p>
    </div>
  );
}
