import React, { useState, useEffect } from "react";
import LandingScreen from "./components/LandingScreen";
import BouncingDotsSplash from "./components/BouncingDotsSplash";
import MainDashboard from "./components/MainDashboard";
import ChatboxMode from "./components/ChatboxMode";
import GamesMode from "./components/GamesMode";
import DailyLearnMode from "./components/DailyLearnMode";
import KannadaTalkMode from "./components/KannadaTalkMode";

export default function App() {
  // Routes: 'welcome' | 'splash' | 'dashboard' | 'bhashantara' | 'games' | 'daily_learn' | 'kannada_talk'
  const [currentView, setCurrentView] = useState("welcome");

  // Warm up Render backend immediately on app load to eliminate cold-start delay
  useEffect(() => {
    const apiBase = import.meta.env.VITE_API_URL || "";
    fetch(`${apiBase}/api/health`).catch(() => {});
  }, []);

  return (
    <div style={{ minHeight: "100vh", width: "100%" }}>
      {/* 1. Welcome Page with Logo and ENTER button (Lavender + Deep Blue) */}
      {currentView === "welcome" && (
        <LandingScreen onEnter={() => setCurrentView("splash")} />
      )}

      {/* 2. Bouncing Dots Splash Screen (Red, Green, Yellow, Blue for 2 seconds) */}
      {currentView === "splash" && (
        <BouncingDotsSplash onComplete={() => setCurrentView("dashboard")} />
      )}

      {/* 3. Main Dashboard (Lavender + Deep Blue) */}
      {currentView === "dashboard" && (
        <MainDashboard
          onNavigate={(mode) => setCurrentView(mode)}
          onBackToWelcome={() => setCurrentView("welcome")}
        />
      )}

      {/* 4. AI Chat Booth & Translation Page (Teal + Mint) */}
      {currentView === "bhashantara" && (
        <ChatboxMode onBackToHome={() => setCurrentView("dashboard")} />
      )}

      {/* 5. Play Games Page (Peach + Coral) */}
      {currentView === "games" && (
        <GamesMode onBackToHome={() => setCurrentView("dashboard")} />
      )}

      {/* 6. Learn Kannada Page (Sage Green + Cream) */}
      {currentView === "daily_learn" && (
        <DailyLearnMode onBackToHome={() => setCurrentView("dashboard")} />
      )}

      {/* 7. Talk with AI Page (Midnight + Electric Blue) */}
      {currentView === "kannada_talk" && (
        <KannadaTalkMode onBackToHome={() => setCurrentView("dashboard")} />
      )}
    </div>
  );
}
