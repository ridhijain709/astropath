# AstroPath — Post-Consultation Journey Layer for AstroLive

> **AstroHack 2026: Build the Next Universe**  
> Participant: **Ridhi Jain** | BBA 2026 | Individual Submission  
> Deadline: August 20, 2026

---

## 🔮 Live Demo

**[→ Open AstroPath](https://ridhijain709.github.io/astropath/)**  
Deployed on **GitHub Pages** via GitHub Actions CI/CD.

---

## 💡 The Core Insight

> *AstroLive excels at real-time 15-minute consultations. AstroPath captures the uncaptured post-consultation continuity gap.*

**AstroPath** transforms every AstroLive consultation into a **personalised 30-day adaptive journey** — so your astrologer's guidance stays with you through every real-world moment that follows, not just the 15 minutes of the session itself.

**One-line thesis:** AstroPath doesn't ask AstroLive to acquire a single new user. It systematically increases customer lifetime value (LTV) on an asset AstroLive already owns — the consultation relationship.

---

## 🏆 What's Inside This Submission

This is a single-URL submission with 3 integrated experiences:

| Tab | What It Contains |
|---|---|
| **✦ AstroPath Prototype** | 8-step interactive closed-loop demo with Gemini AI integration |
| **📄 12-Page Report** | Complete project report: problem, teardown, solution, metrics, business model, references |
| **🗺 War Room** | Full competition strategy: AstroLive forensic teardown, competitor matrix, 10 scored opportunities, compliance checklist |

---

## 🎯 The Problem AstroPath Solves

| Stage | Current AstroLive | The Gap |
|---|---|---|
| Post-consultation | Continuity not built into product flow | No value delivery after the paid session |
| Retention | Generic daily horoscope | Not tied to user's actual life concern or consultation context |
| Viral loop | Minimal organic mechanism | No natural reason to share |
| Revenue | One-off wallet top-ups only | No recurring revenue mechanism |

**AstroLive's biggest gap = the post-consultation continuity void.**

---

## ✦ AstroPath — 8-Step Closed-Loop Flow

```
Step 1 → Landing & Consultation Context Input (Gemini AI personalisation)
Step 2 → Post-Consultation Summary (Astrologer Kavita's structured guidance)
Step 3 → 30-Day Journey Plan Dashboard (milestones + transit markers)
Step 4 → Daily Micro Check-in (45-second reflection slider)
Step 5 → AI Insight & Consistency Reward (score + progress streak)
Step 6 → Cosmic Share Card (copyable social insight graphic)
Step 7 → Pivotal Escalation & Booking (high-intent follow-up → ₹149)
Step 8 → Outcome Loop & Adaptive Feedback (stateful journey re-alignment)
```

**Step 8 is the hero feature:** when a user signals a situation change, AstroPath adapts the next 14-day milestone plan and optionally routes back to the human astrologer. That closes the loop.

---

## 📈 Business Model

| Stream | Mechanism | Revenue |
|---|---|---|
| **AstroPath Subscription** | ₹299/month journey plan | Recurring MRR |
| **Journey-Triggered Follow-up** | ₹149 contextual follow-up consultation | High-intent conversion |
| **Premium Deep Journey** | ₹599/month — includes astrologer DMs | ARPU multiplier |

**North Star Metric:** D30 repeat engagement rate  
**Hypothesised LTV Multiplier:** Target 3–5x vs single-consultation user *(structured as a pilot validation hypothesis, not demonstrated revenue)*

---

## 🌀 Growth Loop

```
User consultation → AstroPath journey starts
→ Daily check-in completed → Milestone reached
→ Shareable Cosmic Insight Card generated
→ Friend discovers AstroLive via shared card
→ Free first consultation → Their AstroPath begins
```

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19 + TypeScript |
| Styling | Tailwind CSS v4 |
| AI | Google Gemini 1.5 Flash (client-side API for prototype demo) |
| Build | Vite 6 |
| Hosting | **GitHub Pages** (deployed via GitHub Actions) |
| Icons | Lucide React |

### Architecture Note
The prototype demonstrates AI journey generation **client-side** for rapid hackathon deployment on GitHub Pages (static hosting). A production architecture would route AI inference through a **secure server-side authenticated endpoint** with API key management, rate limiting, and user privacy controls. The repository includes a `server.ts` scaffold demonstrating this production architecture intent.

---

## ⚙️ Setup & Run Locally

```bash
# 1. Clone the repository
git clone https://github.com/ridhijain709/astropath.git
cd astropath

# 2. Install dependencies
npm install

# 3. Add your Gemini API key (optional)
# Create a .env file:
echo "VITE_GEMINI_API_KEY=your_key_here" > .env

# 4. Run locally
npm run dev

# 5. Build for production
npm run build
```

Get a free Gemini API key at [aistudio.google.com/apikey](https://aistudio.google.com/apikey)

> **Note:** The app works without an API key — it uses rich demo data as fallback. The AI call has a strict 2.5-second timeout to ensure zero hang during live demo.

---

## 📋 Competition Compliance

- [x] Working prototype — publicly accessible URL (GitHub Pages)
- [x] Minimum 8-page report (12 pages, viewable in Report tab)
- [x] Problem statement included
- [x] AstroLive forensic teardown included
- [x] Proposed solution included
- [x] Expected impact included (as pilot hypotheses)
- [x] Success metrics defined
- [x] External sources cited
- [x] AI tools disclosed (Google Gemini, Google Antigravity/Claude)
- [x] Public access — no login required

---

## 🤖 AI Tools Used

| Tool | Purpose |
|---|---|
| Google Gemini 1.5 Flash | Live journey personalisation, post-consultation structuring |
| Google AI Studio | Prototype development assistance |
| Google Antigravity (Claude Sonnet) | Research synthesis, product strategy, war room analysis |

---

## 📚 References

1. AstroLive Official Website — astrolive.app
2. Apple App Store — AstroLive listing (features, ratings, in-app purchases)
3. India Online Astrology Market Report — estimated ~$163M (2024) growing to ~$1.8B (2030), 49% CAGR (industry benchmark)
4. AstroTalk FY25 public data — ₹1,214 Cr revenue milestone
5. User reviews — Google Play Store, Apple App Store, Reddit (pain points research)
6. Co-Star app — viral/social mechanism benchmark
7. Melooha, AskSoma, InstaAstro — competitor product analysis
8. Nir Eyal, *Hooked* — habit loop framework (Cue-Routine-Reward)
9. SaaS industry benchmarks — AI personalisation impact on habit-forming lifestyle apps
10. Unstop — AstroHack 2026 official competition brief

---

## 👤 Participant

**Ridhi Jain**  
BBA Graduate, Batch of 2026  
Individual Participant — AstroHack 2026  
[github.com/ridhijain709](https://github.com/ridhijain709)

---

*Built with 🔮 and competitive intent. August 2026.*
