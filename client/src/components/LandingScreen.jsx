import React, { useEffect } from "react";
import { ArrowRight } from "lucide-react";

export default function LandingScreen({ onEnter }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Enter") onEnter();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onEnter]);

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f3f0ff", // Soft Lavender canvas
        backgroundImage: `
          radial-gradient(at 15% 20%, rgba(167, 139, 250, 0.35) 0px, transparent 55%),
          radial-gradient(at 85% 80%, rgba(30, 58, 138, 0.22) 0px, transparent 55%),
          radial-gradient(at 50% 50%, rgba(224, 231, 255, 0.6) 0px, transparent 60%)
        `,
        padding: "32px 20px",
        position: "relative",
      }}
    >
      {/* Main Glassmorphic Welcome Card */}
      <main
        className="animate-fade-in"
        style={{
          maxWidth: "740px",
          width: "100%",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          background: "rgba(255, 255, 255, 0.72)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(167, 139, 250, 0.35)",
          borderRadius: "28px",
          padding: "44px 36px",
          boxShadow: "0 20px 50px rgba(30, 58, 138, 0.14)",
        }}
      >
        {/* Brand Logo Image */}
        <div
          style={{
            width: "160px",
            height: "160px",
            borderRadius: "28px",
            overflow: "hidden",
            marginBottom: "22px",
            boxShadow: "0 12px 30px rgba(30, 58, 138, 0.18)",
            border: "3px solid rgba(255, 255, 255, 0.85)",
            background: "#ffffff",
          }}
        >
          <img
            src="/logo.jpg"
            alt="Kannada AI Logo"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </div>

        {/* Label */}
        <span
          style={{
            fontSize: "15px",
            fontWeight: "700",
            color: "#4338ca",
            textTransform: "uppercase",
            letterSpacing: "1.6px",
            marginBottom: "12px",
            background: "rgba(224, 231, 255, 0.85)",
            border: "1px solid rgba(167, 139, 250, 0.4)",
            padding: "5px 14px",
            borderRadius: "8px",
          }}
        >
          ಕನ್ನಡ ಭಾಷಾ ಕಲಿಕಾ ವೇದಿಕೆ
        </span>

        {/* Main Hero Heading: 64px */}
        <h1
          style={{
            fontSize: "clamp(38px, 6vw, 64px)",
            fontWeight: "800",
            color: "#1e3a8a",
            lineHeight: "1.15",
            letterSpacing: "-0.02em",
            fontFamily: "var(--font-kannada)",
            marginBottom: "16px",
          }}
        >
          ಕಲಿ ಕನ್ನಡ, ನಲಿ ಕನ್ನಡದಿ
        </h1>

        {/* Body Text: 18px */}
        <p
          style={{
            fontSize: "18px",
            color: "#334155",
            lineHeight: "1.65",
            maxWidth: "520px",
            marginBottom: "34px",
            fontWeight: "400",
          }}
        >
          A thoughtful, intelligent companion designed for learning, translating, and speaking Kannada with ease.
        </p>

        {/* Button: 18px */}
        <button
          onClick={onEnter}
          style={{
            backgroundColor: "#1e3a8a",
            color: "#ffffff",
            border: "1px solid rgba(167, 139, 250, 0.4)",
            borderRadius: "14px",
            padding: "16px 40px",
            fontSize: "18px",
            fontWeight: "600",
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            boxShadow: "0 8px 24px rgba(30, 58, 138, 0.3)",
            transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#312e81";
            e.currentTarget.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#1e3a8a";
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          <span>ಪ್ರವೇಶಿಸಿ (Enter)</span>
          <ArrowRight size={20} />
        </button>

        {/* Small caption: 14px */}
        <span style={{ fontSize: "14px", color: "#4338ca", marginTop: "16px" }}>
          or press <kbd style={{ padding: "3px 8px", background: "#ffffff", border: "1px solid #c7d2fe", borderRadius: "6px", fontSize: "14px", color: "#1e3a8a" }}>Enter ↵</kbd>
        </span>
      </main>

      {/* Bottom signature: 14px */}
      <footer
        style={{
          marginTop: "24px",
          fontSize: "14px",
          color: "#4338ca",
          fontWeight: "600",
        }}
      >
        ಸಿರಿಗನ್ನಡಂ ಗೆಲ್ಗೆ, ಸಿರಿಗನ್ನಡಂ ಬಾಳ್ಗೆ
      </footer>
    </div>
  );
}
