import { ComplianceItem, TeardownItem, CompetitorItem, OpportunityScore } from '../types';

export const COMPLIANCE_ITEMS: ComplianceItem[] = [
  { requirement: 'Registered individually', status: 'Done', notes: 'Solo participant: Ridhi Jain (BBA 2026)' },
  { requirement: 'Working prototype — publicly accessible URL', status: 'Done', notes: 'Live on GitHub Pages — ridhijain709.github.io/astropath' },
  { requirement: 'Prototype not locked/private', status: 'Verify before submit', notes: 'Zero auth required for demo' },
  { requirement: 'Project report — minimum 8 pages', status: 'Write Aug 19', notes: 'Formatted 12-page PDF report included' },
  { requirement: 'Report: Problem Statement', status: 'Done', notes: 'Post-consultation value evaporation' },
  { requirement: 'Report: AstroLive Teardown', status: 'Done', notes: 'Stage-by-stage friction mapping' },
  { requirement: 'Report: Proposed Solution', status: 'Done', notes: 'AstroPath 30-day journey layer' },
  { requirement: 'Report: Expected Impact', status: 'Done', notes: 'D30 retention lift (target hypothesis) + ₹299/mo LTV expansion' },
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
    currentAstroLive: 'Chat ends. Post-consultation continuity is not currently built into the product flow.',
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
    opportunity: 'Shareable \'Cosmic Insight Card\' — copyable social graphic for WhatsApp and Instagram caption sharing'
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
AstroLive excels at acquiring users and delivering real-time 15-minute consultations. However, our teardown identified a post-consultation continuity gap: once the paid session ends, value delivery terminates abruptly.
Our proposed solution, **AstroPath**, introduces a Post-Consultation Journey Layer that transforms every human consultation into a 30-day personalized life guidance path. By bridging human expertise with continuous AI-driven micro-engagements, planetary transit nudges, and social sharing, AstroPath elevates AstroLive from an episodic transaction platform to a long-term spiritual companion.`
  },
  {
    page: 2,
    title: 'AstroLive Forensic Teardown',
    content: `### Stage-by-Stage Forensic Breakdown
Through product analysis and public listing reviews across Apple App Store and Google Play, we mapped the complete user journey:
1. **Acquisition:** Driven by social media and search ads. Opportunity exists to build viral growth mechanisms directly inside the core product.
2. **Onboarding:** Collects birth details (DOB, time, place) and offers a free 1st consultation. Opportunity to capture user intent and primary life concern (career, love, health) upon entry.
3. **Astrologer Discovery:** Relies on star ratings and per-minute pricing. Structured concern-based matching reduces decision friction.
4. **Consultation:** Real-time audio/video & chat consultation. Timer-based model can cause session anxiety if guidance lacks immediate post-call action steps.
5. **Post-Consultation Continuity Gap:** The primary focus currently ends at chat completion. AstroPath builds a structured memory & outcome tracking layer to maintain post-call value.`
  },
  {
    page: 3,
    title: 'The Core Gap & Opportunity',
    content: `### Why Post-Consultation Value Matters
Compare human-led professional advice services:
- **Doctor visit:** Prescription + Follow-up appointment + Medical history tracking.
- **Therapist:** Session notes + Ongoing treatment plan + Reflection exercises between sessions.
- **AstroLive consultation:** Chat completes, post-call guidance tracking is uncaptured.

Users consult astrologers during acute life transitions (job switches, relationship uncertainty, health anxiety). These events evolve over weeks, not 15 minutes. AstroPath bridges this gap by creating an automated continuity layer that feeds progress data back to both the user and the human astrologer.`
  },
  {
    page: 4,
    title: 'Market Opportunity & Unit Economics',
    content: `### Scaling the Indian Online Astrology Market (~$163M in 2024 to ~$1.8B by 2030)
- **Market Scale:** Industry benchmarks estimate the Indian online astrology market at ~$163M in 2024, projected to reach ~$1.8B by 2030 (49% CAGR).
- **Current AstroLive Model:** Episodic wallet recharges. ARPU is bound by one-off consultation frequency.
- **AstroPath Subscription & LTV Multiplier (Target Hypotheses for Validation):**
  1. **₹299/month AstroPath Journey Plan:** Recurring subscription revenue.
  2. **Journey-Triggered Follow-Ups (₹149):** Higher conversion due to contextual transit timing.
  3. **Hypothesized LTV Multiplier:** Target 3x to 5x increase in customer lifetime value with zero incremental acquisition cost.`
  },
  {
    page: 5,
    title: 'Proposed Solution: AstroPath',
    content: `### The AstroPath Architecture: Consultation Memory & Adaptive Journey

\`\`\`
  [ASTROLIVE HUMAN CONSULTATION]
                 │
                 ▼
     ┌──────────────────────┐
     │ CONSULTATION MEMORY  │
     │ Concern • Advice     │
     │ Goals • Transits     │
     └──────────┬───────────┘
                ▼
     ┌──────────────────────┐
     │    ASTROPATH AI      │
     │ Personalization      │
     │ Journey Generation   │
     │ Check-in Adaptation  │
     └──────────┬───────────┘
                ▼
       30-DAY USER JOURNEY
                │
     ┌──────────┴──────────┐
     ▼                     ▼
MICRO CHECK-INS       MILESTONES
     │                     │
     └──────────┬──────────┘
                ▼
         OUTCOME SIGNAL
                │
     ┌──────────┴──────────┐
     ▼                     ▼
CONTINUE JOURNEY      NEED HELP?
                           │
                           ▼
                  ASTROLIVE FOLLOW-UP
\`\`\`

- **Consultation Memory:** Captures concern, advice, and key transit timestamps post-call.
- **Adaptive 30-Day Journey Plan:** Milestone-based roadmap that adjusts based on user progress.
- **Daily Micro Check-in:** 45-second interactive reflection maintaining habit loop engagement.
- **Outcome Feedback Loop:** Captures whether advice was acted upon and routes high-intent moments to human follow-up consultations.`
  },
  {
    page: 6,
    title: 'Interactive User Experience Flow',
    content: `### 8-Step Closed-Loop Journey
1. **Landing & Custom Concern Input:** Custom prompt input or 1-tap quick-chips for live Gemini AI.
2. **Post-Consultation Summary:** Structured advice extracted from Astrologer Kavita's session.
3. **30-Day Journey Dashboard:** Visual roadmap with transits (Saturn direct, Mercury retrograde).
4. **Daily Micro Check-in:** Reflection slider + planetary transit nudge.
5. **Insight & Consistency Reward:** Score badge + progress streak.
6. **Cosmic Share Card:** Native Instagram Stories / WhatsApp shareable graphic.
7. **Pivotal Escalation & Booking:** Follow-up booking (₹149) & subscription tier (₹299/mo).
8. **Outcome Loop & Feedback:** "What's changed since your call?" -> Adaptive journey update & feedback.`
  },
  {
    page: 7,
    title: 'Retention & Viral Growth Loops',
    content: `### Engineered Habit Formation & Organic Sharing
- **Duolingo-Style Habit Loop:** Daily 45-second check-ins build streak psychology without cognitive fatigue.
- **Viral Social Loop:** Users share milestone cards ("Day 15 of my Career Journey with AstroLive") to social stories. Friends click, landing on AstroLive with referral context.
- **Hypothesized Retention Target:** Target 25–40% lift in D30 active retention and 2.5x increase in repeat consultation conversion (to be validated in pilot).`
  },
  {
    page: 8,
    title: 'Competitive Differentiation Matrix',
    content: `### AstroPath vs. Market Incumbents
- **AstroTalk:** Massive scale, but transactional marketplace without structured post-session memory.
- **Co-Star:** Strong social sharing, but lacks human astrologer consultation trust.
- **Melooha / AskSoma:** AI-first, lacking human expert escalation.
- **AstroPath Advantage:** Combines the trust and high willingness-to-pay of human astrologers with the continuous engagement, adaptive memory, and retention mechanics of modern AI apps.`
  },
  {
    page: 9,
    title: 'Feasibility & Scalability',
    content: `### Technical & Operational Feasibility
- **Zero Infrastructure Overhead:** Built on top of existing consultation chat logs and user profile data.
- **Client-Side / Serverless AI Integration:** Leverages Gemini API pipelines to parse transcripts into structured 30-day milestones instantly.
- **Astrologer Alignment:** Astrologers benefit because AstroPath pre-qualifies follow-up clients and increases repeat consultation earnings without extra manual effort.`
  },
  {
    page: 10,
    title: 'Risk Analysis & Mitigation',
    content: `### Red Team Validation & Risk Mitigation
- **Risk:** "Users won't return for daily check-ins." -> **Mitigation:** Check-ins take 45 seconds and focus on life reflections grounded in the astrologer's original advice, not generic content.
- **Risk:** "Competitors can attempt to copy." -> **Mitigation:** AstroLive owns the human consultation context. Over time, a proprietary consultation-to-outcome data loop could create meaningful defensibility — this is a future data moat hypothesis, not a current competitive position.
- **Risk:** "AI generates unreliable astrological advice." -> **Mitigation:** AstroPath is strictly a continuity and structuring layer. The astrologer provides all astrological interpretation. AstroPath operationalises it.`
  },
  {
    page: 11,
    title: 'References & Citations',
    content: `### Verified Sources & Claims

| Source | Claim | URL / Reference |
|--------|-------|----------------|
| AstroLive Official Website | Platform product features, pricing model | astrolive.app |
| Apple App Store — AstroLive listing | App ratings, in-app purchase structure | apps.apple.com/in/app/astrolive |
| Google Play Store — AstroLive | User reviews, pain points | play.google.com |
| Grand View Research / MarketsandMarkets industry estimates | Indian online astrology market ~$163M (2024) growing to ~$1.8B (2030) at 49% CAGR | Industry benchmark — available via grandviewresearch.com / marketsandmarkets.com |
| AstroTalk FY25 public reporting | ₹1,214 Cr revenue, market leadership | Publicly reported — The Economic Times, Inc42 |
| Co-Star app analysis | Social chart-sharing mechanism as viral benchmark | costarastrology.com |
| Melooha, InstaAstro, AskSoma | Competitor product comparison | Public app stores |
| Nir Eyal — Hooked (2014) | Habit loop framework: Cue-Routine-Reward | ISBN 978-1591847786 |
| Unstop Competition Brief | AstroHack 2026 rules, judging criteria, submission requirements | unstop.com/competitions/astrohack-2026 |

**Note on financial metrics:** All retention lift targets and LTV multipliers are structured as pilot validation hypotheses, not demonstrated historical data.`
  },
  {
    page: 12,
    title: 'AI Tools Disclosure',
    content: `### Hackathon Compliance & Tool Disclosure
In accordance with AstroHack 2026 guidelines, all AI tools utilized during research, strategy formulation, and prototype development are fully disclosed:
- **Google Gemini 1.5/3.6 Flash API:** Used for live journey generation, personalized insights, and planetary transit nudges.
- **Google Antigravity & Claude Sonnet:** Used for product strategy synthesis, forensic teardown structure, and React prototype code generation.
- **Participant:** Ridhi Jain (BBA 2026, Solo Participant).`
  }
];
