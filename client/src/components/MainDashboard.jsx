import React from "react";
import { ArrowUpRight, ArrowLeft } from "lucide-react";

export default function MainDashboard({ onNavigate, onBackToWelcome }) {
  const pathways = [
    {
      id: "bhashantara",
      number: "01",
      title: "AI Chat & Translate",
      kannada: "AI ಸಂವಾದ & ಭಾಷಾಂತರ",
      description: "Interactive AI Chat Booth for questions, conversations, and direct bilingual translation.",
      accent: "#0d9488", // Teal
      tagBg: "rgba(204, 251, 241, 0.7)",
      borderTone: "rgba(13, 148, 136, 0.3)",
      tag: "Teal + Mint",
    },
    {
      id: "games",
      number: "02",
      title: "Play Games",
      kannada: "ಭಾಷಾ ಆಟಗಳು",
      description: "1,000+ sentence formation puzzles, word discovery, and Karnataka cultural trivia.",
      accent: "#f97316", // Coral/Peach
      tagBg: "rgba(255, 237, 213, 0.8)",
      borderTone: "rgba(249, 115, 22, 0.3)",
      tag: "Peach + Coral",
    },
    {
      id: "daily_learn",
      number: "03",
      title: "Learn Kannada",
      kannada: "ದಿನದ ಕಲಿಕೆ",
      description: "10 daily problems with 24-hour calendar unlock, riddles, proverbs, and moral lessons.",
      accent: "#4d7c0f", // Sage
      tagBg: "rgba(236, 252, 203, 0.8)",
      borderTone: "rgba(132, 204, 22, 0.35)",
      tag: "Sage + Cream",
    },
    {
      id: "kannada_talk",
      number: "04",
      title: "Talk with AI",
      kannada: "ಕನ್ನಡ ಸಂಭಾಷಣೆ",
      description: "Hands-free continuous spoken dialogue partner that always responds in authentic Kannada.",
      accent: "#2563eb", // Electric Blue
      tagBg: "rgba(219, 234, 254, 0.8)",
      borderTone: "rgba(37, 99, 235, 0.3)",
      tag: "Midnight + Blue",
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f3f0ff", // Lavender + Deep Blue theme
        backgroundImage: `
          radial-gradient(at 10% 15%, rgba(167, 139, 250, 0.3) 0px, transparent 50%),
          radial-gradient(at 90% 85%, rgba(30, 58, 138, 0.2) 0px, transparent 50%),
          radial-gradient(at 50% 50%, rgba(224, 231, 255, 0.6) 0px, transparent 55%)
        `,
        color: "#1e293b",
        padding: "36px 24px 80px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Top Glass Navigation */}
      <header
        style={{
          width: "100%",
          maxWidth: "1120px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "16px 24px",
          background: "rgba(255, 255, 255, 0.72)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: "1px solid rgba(167, 139, 250, 0.35)",
          borderRadius: "16px",
          marginBottom: "36px",
          boxShadow: "0 4px 20px rgba(30, 58, 138, 0.06)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {onBackToWelcome && (
            <button
              onClick={onBackToWelcome}
              title="Return to welcome"
              style={{
                background: "rgba(255, 255, 255, 0.8)",
                border: "1px solid #c7d2fe",
                color: "#1e3a8a",
                cursor: "pointer",
                padding: "8px 12px",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                fontSize: "16px",
              }}
            >
              <ArrowLeft size={18} />
            </button>
          )}
          <span style={{ fontSize: "22px", fontWeight: "700", color: "#1e3a8a" }}>
            ಕಲಿ ಕನ್ನಡ <span style={{ color: "#6366f1", fontWeight: "400" }}>/ Dashboard</span>
          </span>
        </div>

        <span style={{ fontSize: "15px", color: "#4338ca", fontWeight: "600" }}>
          ಸಿರಿಗನ್ನಡಂ ಗೆಲ್ಗೆ, ಸಿರಿಗನ್ನಡಂ ಬಾಳ್ಗೆ
        </span>
      </header>

      {/* Dashboard Heading: 44px */}
      <section
        style={{
          width: "100%",
          maxWidth: "1120px",
          marginBottom: "36px",
        }}
      >
        <span
          style={{
            fontSize: "15px",
            fontWeight: "700",
            color: "#4338ca",
            textTransform: "uppercase",
            letterSpacing: "1.5px",
            display: "block",
            marginBottom: "8px",
          }}
        >
          Learning Pathways
        </span>
        <h2
          style={{
            fontSize: "clamp(32px, 4vw, 44px)",
            fontWeight: "800",
            color: "#1e3a8a",
            letterSpacing: "-0.02em",
            marginBottom: "12px",
          }}
        >
          Select an interactive pathway
        </h2>
        <p
          style={{
            fontSize: "18px",
            color: "#334155",
            maxWidth: "660px",
            lineHeight: "1.6",
          }}
        >
          Choose from AI Chat & Translation, 1,000+ educational games, 10 daily Kannada challenges, or hands-free spoken Kannada AI.
        </p>
      </section>

      {/* Pathways Grid */}
      <div
        style={{
          width: "100%",
          maxWidth: "1120px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "24px",
        }}
      >
        {pathways.map((item) => (
          <div
            key={item.id}
            onClick={() => onNavigate(item.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && onNavigate(item.id)}
            style={{
              background: "rgba(255, 255, 255, 0.78)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: `1px solid ${item.borderTone}`,
              borderRadius: "20px",
              padding: "28px 24px",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: "270px",
              boxShadow: "0 10px 30px rgba(30, 58, 138, 0.06)",
              transition: "all 0.22s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "0 18px 36px rgba(30, 58, 138, 0.12)";
              e.currentTarget.style.borderColor = item.accent;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 10px 30px rgba(30, 58, 138, 0.06)";
              e.currentTarget.style.borderColor = item.borderTone;
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "18px",
                }}
              >
                <span style={{ fontSize: "16px", fontWeight: "700", color: item.accent }}>
                  {item.number}
                </span>

                <span
                  style={{
                    fontSize: "14px",
                    fontWeight: "700",
                    color: item.accent,
                    backgroundColor: item.tagBg,
                    border: `1px solid ${item.borderTone}`,
                    padding: "4px 10px",
                    borderRadius: "6px",
                  }}
                >
                  {item.tag}
                </span>
              </div>

              {/* Card Heading: 26px */}
              <h3
                style={{
                  fontSize: "26px",
                  fontWeight: "700",
                  color: "#1e293b",
                  marginBottom: "6px",
                }}
              >
                {item.title}
              </h3>

              {/* Subheading: 22px */}
              <p
                style={{
                  fontFamily: "var(--font-kannada)",
                  fontSize: "20px",
                  color: item.accent,
                  fontWeight: "600",
                  marginBottom: "12px",
                }}
              >
                {item.kannada}
              </p>

              {/* Secondary text: 16px */}
              <p
                style={{
                  fontSize: "16px",
                  color: "#475569",
                  lineHeight: "1.55",
                }}
              >
                {item.description}
              </p>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                marginTop: "20px",
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "10px",
                  background: item.tagBg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: item.accent,
                  border: `1px solid ${item.borderTone}`,
                }}
              >
                <ArrowUpRight size={20} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
