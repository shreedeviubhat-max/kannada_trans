# ಕಲಿ ಕನ್ನಡ, ನಲಿ ಕನ್ನಡದಿ (Kali Kannada AI)

> **"ಸಿರಿಗನ್ನಡಂ ಗೆಲ್ಗೆ, ಸಿರಿಗನ್ನಡಂ ಬಾಳ್ಗೆ"**

An intelligent, culturally grounded multimodal web application for **learning, translating, playing, and speaking Kannada**—powered by **Google Gemini**, **React + Vite**, and **Node.js + Express**.

---

## 🔗 Project Links

- **GitHub Repository:** [github.com/shreedeviubhat-max/kannada_trans](https://github.com/shreedeviubhat-max/kannada_trans)
- **Live Backend API (Render):** [backend1-904f.onrender.com/api/health](https://backend1-904f.onrender.com/api/health)
- **Frontend Deployment (Vercel):** Deploy the `client/` directory on Vercel with `VITE_API_URL=https://backend1-904f.onrender.com`

---

## ✨ Key Features

1. **Welcome & Animated Splash Experience**
   - Custom **Kannada AI** brand logo on the Welcome Screen (`Lavender + Deep Blue` glassmorphism).
   - Smooth 2-second **Red, Green, Yellow, Blue** bouncing-dots transition leading into the Main Dashboard.

2. **AI Chat Booth & Direct Translate (`Teal + Mint`)**
   - **AI Chat Booth:** Ask questions, practice grammar, or explore Karnataka's culture in Kannada or English with fast streaming responses.
   - **Direct Translate (ಭಾಷಾಂತರ):** Instant, clean Kannada-only translations without unnecessary paragraphs.
   - **Multimodal Support:** Upload images, camera photos (street signs/menus), or documents, plus voice-to-text input and audio pronunciation.

3. **Play Games (`Peach + Coral`)**
   - **1,000+ Questions per Block** with endless practice (no remaining question counters):
     - **Sentence Builder:** Arrange jumbled Kannada words into proper SOV sentence structures.
     - **Word Discovery:** Tap letter tiles to uncover hidden Kannada vocabulary.
     - **Karnataka Trivia & Grammar:** Challenging multiple-choice questions on Karnataka history, literature, Jnanpith awardees, and grammar (*ಸಂಧಿ, ಸಮಾಸ*).

4. **Learn Kannada — Daily Challenge (`Sage Green + Cream`)**
   - **10 Daily Problems** tied to your calendar date, featuring Kannada riddles (*ಒಗಟು*), proverb completions (*ಗಾದೆ*), situation-to-proverb matching (*ಸನ್ನಿವೇಶ*), and moral stories (*ನೀತಿ*).
   - **24-Hour Countdown Timer:** Automatically unlocks the next day's 10 challenges at midnight.

5. **Hands-Free Talk with AI (`Midnight + Electric Blue`)**
   - Continuous **Voice Activity Detection (VAD)** and automatic end-of-turn silence detection (~1.3s)—no need to press Send for every turn.
   - **Speak in Any Language, AI Replies Strictly in Kannada:** Speak in English, Hindi, Kannada, or mixed Kanglish; the AI understands your intent and responds naturally in authentic spoken Kannada (`kn-IN`) with barge-in interrupt support.

---

## 🛠️ Languages & Tech Stack Used

- **Languages:** JavaScript (ES6+), HTML5, CSS3, Kannada Unicode (`Noto Sans Kannada`)
- **Frontend:** React 18, Vite, Lucide React Icons, React Markdown, Canvas Confetti, Glassmorphism UI
- **Backend:** Node.js, Express.js, CORS, Dotenv
- **AI & Speech:** Google Gemini API (`@google/generative-ai`), Server-Sent Events (SSE) Streaming, Web Speech API (`SpeechRecognition` & `SpeechSynthesis`)
- **Hosting:** Vercel (Frontend) & Render (Backend)

---

## 📁 Project Structure

```text
kannada_trans/
├── api/
│   └── index.js                       # Express backend, Gemini integration & SSE streaming
├── client/
│   ├── public/
│   │   └── logo.jpg                   # Kannada AI brand logo
│   ├── src/
│   │   ├── components/
│   │   │   ├── LandingScreen.jsx      # Welcome page (Lavender + Deep Blue)
│   │   │   ├── BouncingDotsSplash.jsx # 2s Red/Green/Yellow/Blue bouncing dots loader
│   │   │   ├── MainDashboard.jsx      # 4-pathway glassmorphic dashboard
│   │   │   ├── ChatboxMode.jsx        # AI Chat Booth & Direct Translate (Teal + Mint)
│   │   │   ├── GamesMode.jsx          # 1000+ questions per block (Peach + Coral)
│   │   │   ├── DailyLearnMode.jsx     # 10 daily problems & 24h timer (Sage + Cream)
│   │   │   └── KannadaTalkMode.jsx    # Hands-free Kannada voice AI (Midnight + Blue)
│   │   ├── data/
│   │   │   ├── dailyBank.js           # Daily riddles, proverbs & moral stories
│   │   │   └── gamesQuestions1000.js  # 1,000-question generator for all 3 game modes
│   │   ├── App.jsx                    # Application routing
│   │   └── index.css                  # Typography scale & glassmorphism styles
│   ├── package.json
│   └── vite.config.js
├── .env.example
├── package.json
└── README.md
```

---

## 🚀 Quick Start (Local Development)

### 1. Prerequisites
- Node.js (v18+)
- A Google Gemini API Key from [Google AI Studio](https://aistudio.google.com/)

### 2. Setup Environment
Create a `.env` file in the root directory:
```bash
cp .env.example .env
```
Add your configuration in `.env`:
```env
GEMINI_API_KEY=your_actual_gemini_api_key_here
PORT=5000
GEMINI_MODEL=gemini-2.5-flash
VITE_API_URL=http://localhost:5000
```

### 3. Install Dependencies & Run
```bash
npm run install:all
npm run dev
```
Open `http://localhost:5173` in your browser.
