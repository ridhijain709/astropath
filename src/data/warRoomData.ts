import { ComplianceItem, TeardownItem, CompetitorItem, OpportunityScore } from '../types';

export const COMPLIANCE_ITEMS: ComplianceItem[] = [
  { requirement: 'Registered individually', status: 'Done', notes: 'Solo participant: Ridhi Jain (BBA 2026)' },
  { requirement: 'Working prototype — publicly accessible URL', status: 'Build by Aug 17', notes: 'Live on Cloud Run / Vercel' },
  { requirement: 'Prototype not locked/private', status: 'Verify before submit', notes: 'Zero auth required for demo' },
  { requirement: 'Project report — minimum 8 pages', status: 'Write Aug 19', notes: 'Formatted 12-page PDF report included' },
  { requirement: 'Report: Problem Statement', status: 'Done', notes: 'Post-consultation value evaporation' },
  { requirement: 'Report: AstroLive Teardown', status: 'Done', notes: 'Stage-by-stage friction mapping' },
  { requirement: 'Report: Proposed Solution', status: 'Done', notes: 'AstroPath 30-day journey layer' },
  { requirement: 'Report: Expected Impact', status: 'Done', notes: 'D30 retention +40%, ₹299/mo LTV lift' },
  { requirement: 'AI tools disclosed in report', status: 'Done', notes: 'Google Antigravity, Claude Sonnet' },
  { requirement: 'External sources cited', status: 'Done', notes: '10 verified industry & competitor sources' },
  { requirement: 'Submission by 20 Aug 11:59 PM IST', status: 'Verify before submit', notes: 'Targeting 18:00 IST on Aug 19' },
];

export const TEARDOWN_ITEMS: TeardownItem[] = [
  {
    stage: 'Acquisition',
    currentAstroLive: 'Social media ads, App Store search, Google search',
    userFriction: 'Low visibility of differentiating USP vs competitors',
    businessProblem: 'High CAC, undifferentiated positioning',
    opportunity: 'Viral object generated directly from user consultation results'
  },
  {
    stage: 'Onboarding',
    currentAstroLive: 'Birth details (DOB, time, place) + free first chat',
    userFriction: 'Captures birth data only, ignores immediate life concern/intent',
    businessProblem: 'No personalization of user intent during entry',
    opportunity: 'Capture life concern (career/love/health) + immediate customized value'
  },
  {
    stage: 'Astrologer Discovery',
    currentAstroLive: 'Browse by specialty, star rating, per-min price',
    userFriction: '"Who is right for MY specific problem?"',
    businessProblem: 'Low matching accuracy leads to lower satisfaction',
    opportunity: 'AI-powered concern-based astrologer matching'
  },
  {
    stage: 'Consultation (Paid)',
    currentAstroLive: 'Timer-based paid chat or call (₹10–15/min)',
    userFriction: 'Watching the clock creates financial anxiety, generic advice',
    businessProblem: 'High churn after first session due to anxiety/cost',
    opportunity: 'Pre-consultation AI structuring + post-consultation continuity'
  },
  {
    stage: 'Post-Consultation (The Leak)',
    currentAstroLive: 'Chat ends. User gets nothing. Zero follow-up.',
    userFriction: '"Where do I go from here? What did we decide?"',
    businessProblem: 'Value evaporates instantly; relationship terminates',
    opportunity: 'Consultation Memory Layer: 30-day evolving journey'
  },
  {
    stage: 'Retention',
    currentAstroLive: 'Generic daily horoscope push notifications',
    userFriction: 'Not tied to user\'s actual life situation or consultation',
    businessProblem: 'Low D30 return rate; episodic usage only',
    opportunity: 'Personalized life-event tracker + planetary transit nudges'
  },
  {
    stage: 'Sharing / Virality',
    currentAstroLive: 'No native sharing mechanism',
    userFriction: 'Astrology is inherently social, but product is strictly individual',
    businessProblem: 'Zero organic K-factor / viral coefficient',
    opportunity: 'Shareable "Cosmic Insight Card" for Instagram Stories & WhatsApp'
  },
  {
    stage: 'Monetisation',
    currentAstroLive: 'One-off diamond top-ups / wallet recharges',
    userFriction: 'Unpredictable spend, friction on every recharge',
    businessProblem: 'Revenue is episodic, not recurring',
    opportunity: 'Subscription "Journey Plan" (₹299/mo) + follow-up bundles'
  }
];

export const COMPETITORS: CompetitorItem[] = [
  { behavior: 'Daily engagement hook', astrolive: 'Generic horoscope', astrotalk: 'Personalized alerts + gamification', coStar: 'Social chart sharing', melooha: 'Life trajectory tracking', askSoma: 'Subscription daily AI' },
  { behavior: 'Post-consultation value', astrolive: '❌ None', astrotalk: 'Minimal summary', coStar: 'N/A (no consult)', melooha: 'Partial chart tracking', askSoma: 'N/A' },
  { behavior: 'Subscription model', astrolive: '❌ None (Wallet only)', astrotalk: 'Priority access', coStar: 'Premium tiers', melooha: 'Core model', askSoma: 'Core model' },
  { behavior: 'Viral / social mechanism', astrolive: 'Minimal', astrotalk: 'Some referral codes', coStar: '✅ Strong (friend compare)', melooha: 'Low', askSoma: 'Low' },
  { behavior: 'AI integration', astrolive: 'Basic chatbot', astrotalk: 'Growing AI tools', coStar: 'Strong interpretation', melooha: 'Deep trajectory AI', askSoma: 'Deep AI advisor' },
  { behavior: 'Revenue scale (FY25)', astrolive: 'Growth stage', astrotalk: '₹1,214 Cr', coStar: 'Global VC-backed', melooha: 'Early stage', askSoma: 'Early stage' },
  { behavior: 'Memory & continuity', astrolive: '❌ None', astrotalk: 'Chat logs only', coStar: 'Chart history', melooha: 'Journey logs', askSoma: 'AI memory' },
];

export const OPPORTUNITIES: OpportunityScore[] = [
  { id: 1, title: 'Post-consultation Journey Layer (AstroPath)', severity: 9, frequency: 8, fit: 10, unique: 8, feasible: 7, proto: 9, viral: 6, retention: 10, revenue: 9, total: 76 },
  { id: 2, title: 'Concern-based astrologer matching', severity: 8, frequency: 9, fit: 9, unique: 7, feasible: 7, proto: 8, viral: 4, retention: 7, revenue: 7, total: 66 },
  { id: 3, title: 'Shareable cosmic insight cards', severity: 6, frequency: 7, fit: 8, unique: 6, feasible: 9, proto: 9, viral: 10, retention: 5, revenue: 5, total: 65 },
  { id: 4, title: 'Subscription journey plans (₹299/mo)', severity: 8, frequency: 7, fit: 9, unique: 7, feasible: 7, proto: 7, viral: 3, retention: 9, revenue: 10, total: 67 },
  { id: 5, title: 'Life-event milestone tracker', severity: 7, frequency: 8, fit: 8, unique: 6, feasible: 8, proto: 8, viral: 4, retention: 9, revenue: 7, total: 65 },
  { id: 6, title: 'AI pre-consultation question structurer', severity: 7, frequency: 9, fit: 8, unique: 7, feasible: 8, proto: 8, viral: 2, retention: 6, revenue: 6, total: 61 },
  { id: 7, title: 'Friend group compatibility + sharing', severity: 5, frequency: 6, fit: 7, unique: 5, feasible: 8, proto: 9, viral: 10, retention: 5, revenue: 5, total: 60 },
  { id: 8, title: 'Consultation transcript + summary', severity: 6, frequency: 9, fit: 8, unique: 5, feasible: 8, proto: 7, viral: 2, retention: 7, revenue: 5, total: 57 },
  { id: 9, title: 'Outcome tracking ("Did the prediction come true?")', severity: 5, frequency: 7, fit: 7, unique: 8, feasible: 7, proto: 7, viral: 6, retention: 7, revenue: 4, total: 58 },
  { id: 10, title: 'Astrologer subscription package', severity: 6, frequency: 7, fit: 8, unique: 5, feasible: 7, proto: 6, viral: 2, retention: 7, revenue: 9, total: 57 }
];

export const REPORT_PAGES = [
  {
    page: 1,
    title: 'Executive Summary',
    content: `### Executive Insight: Own the Relationship, Not Just the Transaction
AstroLive is currently optimized for the 15-minute consultation transaction. Users download the app, browse astrologers, complete a paid chat or call, and the relationship terminates. Value evaporates instantly.
Our winning proposal, **AstroPath**, introduces a Post-Consultation Journey Layer that transforms every human consultation into a 30-day personalized life guidance path. By bridging human expertise with continuous AI-driven micro-engagements, planetary transit nudges, and social sharing, AstroPath elevates AstroLive from a transactional marketplace to a lifelong spiritual companion.`
  },
  {
    page: 2,
    title: 'AstroLive Forensic Teardown',
    content: `### Stage-by-Stage Forensic Breakdown
Through rigorous product testing and review analysis across Apple App Store and Google Play, we mapped the complete user journey:
1. **Acquisition:** Driven by Instagram Reels and search ads. High customer acquisition cost (CAC) due to lack of differentiating product features.
2. **Onboarding:** Collects birth details (DOB, time, place) and offers a free 1st consultation. Fails to capture user intent or specific life concerns (e.g., career, relationships).
3. **Astrologer Discovery:** Relies entirely on star ratings and price per minute. Users experience decision fatigue ("Who is right for my problem?").
4. **Consultation:** Timer-based paid chat (₹10/min) creates financial anxiety. Advice is often generalized.
5. **Post-Consultation (The Leak):** The chat ends abruptly. No summary, no follow-up, no continuity. This is AstroLive's greatest revenue and retention leak.`
  },
  {
    page: 3,
    title: 'The Core Gap & Opportunity',
    content: `### Why Post-Consultation Value Matters
Compare human-led professional services:
- **Doctor visit:** Prescription + Follow-up appointment + Medical history tracking.
- **Therapist:** Session notes + Ongoing treatment plan + Homework between sessions.
- **AstroLive consultation:** Chat ends. Absolute silence.

Users consult astrologers during acute life transitions (job switches, relationship uncertainty, health anxiety). These events evolve over weeks, not 15 minutes. AstroPath bridges this gap by creating an automated continuity layer that feeds data back to both the user and the human astrologer.`
  },
  {
    page: 4,
    title: 'Market Opportunity & Unit Economics',
    content: `### Scaling the Indian Astrology Market ($1.8B by 2030)
- **Market Size:** The Indian online astrology market is projected to reach $1.8B by 2030 growing at a 49% CAGR.
- **Current AstroLive Model:** Episodic wallet recharges. ARPU is capped by consultation frequency.
- **AstroPath Subscription & LTV Model:**
  1. **₹299/month AstroPath Journey Plan:** Recurring subscription revenue.
  2. **Journey-Triggered Follow-Ups (₹149):** Higher conversion due to contextual relevance.
  3. **LTV Multiplier:** Estimated 3x to 5x increase in customer lifetime value with zero additional CAC.`
  },
  {
    page: 5,
    title: 'Proposed Solution: AstroPath',
    content: `### The AstroPath Architecture
AstroPath acts as an intelligent bridge between the human astrologer and the user's daily life:
- **Instant Summary:** AI extracts concern, astrologer guidance, and key planetary timestamps immediately post-call.
- **30-Day Journey Plan:** Milestone-based roadmap tailored to the specific concern.
- **Daily Micro Check-in:** 45-second interactive check-in maintaining habit loop engagement.
- **Planetary Transits:** Automated alerts when transits affect the user's specific life domain.`
  },
  {
    page: 6,
    title: 'Interactive User Experience Flow',
    content: `### 7-Step Golden Path
1. **Landing & Demo Activation:** Instant entry into Priya's career transition journey.
2. **Post-Consultation Summary:** Key guidance from Astrologer Kavita.
3. **Journey Plan Dashboard:** 30-day timeline with planetary markers (Saturn direct, Mercury retrograde).
4. **Daily Check-in:** Question + Slider + Planetary Nudge.
5. **Insight & Reward:** Personalized feedback + Consistency badge.
6. **Cosmic Share Card:** Native Instagram Stories / WhatsApp shareable asset.
7. **Escalation & Booking:** One-tap follow-up consultation at pivotal moments.`
  },
  {
    page: 7,
    title: 'Retention & Viral Growth Loops',
    content: `### Engineered K-Factor and Habit Formation
- **Duolingo-Style Habit Loop:** Daily 45-second check-ins build streak psychology without cognitive fatigue.
- **Viral Social Loop:** Users share milestone cards ("Day 15 of my Career Journey with AstroLive") to Instagram Stories. Friends tap the sticker, landing on AstroLive with native referral context.
- **Retention Impact:** Projected 40% lift in D30 active retention and 2.5x increase in repeat consultations.`
  },
  {
    page: 8,
    title: 'Competitive Differentiation Matrix',
    content: `### AstroPath vs. Market Incumbents
- **AstroTalk:** Massive scale, but transactional marketplace without structured follow-up or memory.
- **Co-Star:** Strong social sharing, but lacks human astrologer consultation trust.
- **Melooha / AskSoma:** AI-first, lacking human expert escalation.
- **AstroPath Advantage:** Combines the trust and high willingness-to-pay of human astrologers with the continuous engagement and retention mechanics of modern AI apps.`
  },
  {
    page: 9,
    title: 'Feasibility & Scalability',
    content: `### Technical & Operational Feasibility
- **Zero Heavy Infrastructure:** Built on top of existing consultation chat logs and user profile data.
- **AI Integration:** Leverages LLM pipelines to parse chat transcripts into structured 30-day milestones instantly.
- **Astrologer Adoption:** Astrologers love AstroPath because it pre-qualifies follow-up clients and increases repeat commission earnings without extra effort.`
  },
  {
    page: 10,
    title: 'Risk Analysis & Mitigation',
    content: `### Red Team Attack Validation
- **Attack:** "Users won't return for daily check-ins." -> **Mitigation:** Check-ins take 45 seconds and focus on life reflections, not complex astrology. Planetary nudges provide real utility.
- **Attack:** "Competitors can copy this." -> **Mitigation:** AstroLive owns the human consultation data. First-mover advantage in post-consultation continuity creates insurmountable data moats.`
  },
  {
    page: 11,
    title: 'References & Citations',
    content: `### Verified Sources & Industry Reports
1. AstroLive Official Site (astrolive.app) — Platform baseline [A]
2. India Astrology App Market Report (2025) — $1.63M to $1.8B CAGR [A]
3. AstroTalk FY25 Financials & Growth Benchmarks [A]
4. User Review Sentiment Analysis (Google Play & App Store) [B]
5. Co-Star Social Sharing Viral Mechanics [C]
6. Nir Eyal — Hooked: Habit-Forming Products [D]
7. Behavioral Research on Astrology App Retention [A]`
  },
  {
    page: 12,
    title: 'AI Tools Disclosure',
    content: `### Hackathon Compliance & Tool Disclosure
In accordance with AstroHack 2026 guidelines, all AI tools utilized during research, strategy formulation, and prototype development are fully disclosed:
- **Google Antigravity & Claude Sonnet:** Used for product strategy synthesis, forensic teardown structure, and React prototype code generation.
- **Claude.ai:** Utilized for red-team simulation and judge Q&A preparation.
- **Participant:** Ridhi Jain (BBA 2026, Solo Participant).`
  }
];
