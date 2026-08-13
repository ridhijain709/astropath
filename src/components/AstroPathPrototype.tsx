import React, { useState } from 'react';
import { Sparkles, ArrowRight, ArrowLeft, Calendar, Share2, CheckCircle2, Star, Clock, ShieldCheck, Heart, RefreshCw, MessageSquare, Bot } from 'lucide-react';

export const AstroPathPrototype: React.FC = () => {
  const [step, setStep] = useState<number>(1);
  const [sliderValue, setSliderValue] = useState<number>(3);
  const [isShared, setIsShared] = useState<boolean>(false);
  const [isBooked, setIsBooked] = useState<boolean>(false);
  const [customConcern, setCustomConcern] = useState<string>('Transitioning from corporate marketing to AI product strategy');
  const [isGeneratingAI, setIsGeneratingAI] = useState<boolean>(false);
  const [aiJourney, setAiJourney] = useState<any>(null);
  const [outcomeSelection, setOutcomeSelection] = useState<'progress' | 'changed' | 'urgent' | null>(null);

  const handleGenerateAI = async () => {
    setIsGeneratingAI(true);
    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
      if (apiKey) {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 2500); // 2.5s strict timeout

        const prompt = `You are the AI continuity assistant for an AstroLive consultation. Use Astrologer Kavita's advice and user Priya's concern: "${customConcern}" to transform existing guidance into a structured 30-day follow-through journey. Do not invent new astrological calculations or replace the astrologer's interpretation.
Generate a JSON response for a 30-day AstroPath post-consultation journey plan:
{
  "summary": "A 2-sentence professional summary capturing the astrologer's guidance and recommended follow-through.",
  "keyGuidance": "Astrologer Kavita's core recommendation (e.g. focus on research and due diligence before committing).",
  "milestones": [
    { "day": "Day 1", "title": "Initial Alignment", "description": "Setting intention and reviewing immediate readiness." },
    { "day": "Day 7", "title": "First Review", "description": "Review of tactical action steps taken." },
    { "day": "Day 15", "title": "Decision Window", "description": "Key review window recommended by astrologer." },
    { "day": "Day 30", "title": "Journey Review", "description": "Outcome evaluation and follow-up consultation." }
  ],
  "checkInQuestion": "A targeted 45-second micro reflection question for Day 1 specific to this concern.",
  "planetaryNudge": "A daily reflection reminder grounded in the astrologer's consultation advice. Under 40 words."
}
Return ONLY valid JSON without markdown formatting.`;

        try {
          const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              signal: controller.signal,
              body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: { temperature: 0.7, responseMimeType: 'application/json' }
              })
            }
          );
          clearTimeout(timeoutId);
          const result = await response.json();
          const text = result.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
          const journey = JSON.parse(text);
          setAiJourney(journey);
        } catch (apiErr) {
          console.warn('API call timed out or failed, using robust fallback:', apiErr);
          setAiJourney({
            summary: `Astrologer Kavita's Guidance Summary: Your concern regarding "${customConcern}" requires structured research and validation before taking final action.`,
            keyGuidance: "Astrologer Kavita's Advice: 'Do not rush the transition. Use the next 3 weeks for due diligence, portfolio alignment, and market research before committing.'",
            milestones: [
              { day: "Day 1", title: "Initial Alignment", description: "Setting your intention and identifying the 3 core questions to resolve." },
              { day: "Day 7", title: "First Review", description: "Evaluating informational interviews and reviewing early feedback." },
              { day: "Day 15", title: "Decision Window", description: "Optimal review window — energy aligns for decisive transition steps." },
              { day: "Day 30", title: "Journey Review", description: "Review milestone execution and consult Kavita for the next phase." }
            ],
            checkInQuestion: `On a scale of 1–5, how much clarity do you feel today about taking your next step regarding: "${customConcern}"?`,
            planetaryNudge: "AstroPath Reflection — Today favours analytical research and portfolio preparation. Focus on clarity before commitment."
          });
        }
      } else {
        // Rich demo fallback
        setAiJourney({
          summary: `Astrologer Kavita's Guidance Summary: Your concern regarding "${customConcern}" requires structured research and validation before taking final action.`,
          keyGuidance: "Astrologer Kavita's Advice: 'Do not rush the transition. Use the next 3 weeks for due diligence, portfolio alignment, and market research before committing.'",
          milestones: [
            { day: "Day 1", title: "Initial Alignment", description: "Setting your intention and identifying the 3 core questions to resolve." },
            { day: "Day 7", title: "First Review", description: "Evaluating informational interviews and reviewing early feedback." },
            { day: "Day 15", title: "Decision Window", description: "Optimal review window — energy aligns for decisive transition steps." },
            { day: "Day 30", title: "Journey Review", description: "Review milestone execution and consult Kavita for the next phase." }
          ],
          checkInQuestion: `On a scale of 1–5, how much clarity do you feel today about taking your next step regarding: "${customConcern}"?`,
          planetaryNudge: "AstroPath Reflection — Today favours analytical research and portfolio preparation. Focus on clarity before commitment."
        });
      }
      setStep(2);
    } catch (err) {
      console.error('AI generation error:', err);
      setStep(2);
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const handleShare = () => {
    setIsShared(true);
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`Day 1 of my 30-day cosmic career path on AstroLive AstroPath ✦ Astrologer Kavita's guidance: "Do not rush the transition." Join me on astrolive.app/astropath #AstroPath #AstroLive`);
    }
    setTimeout(() => setIsShared(false), 3500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      {/* Prototype Step Indicator */}
      <div className="flex items-center justify-between bg-[#0F1629] border border-[#1F293D] px-6 py-4 rounded-2xl">
        <div className="flex items-center space-x-3">
          <span className="w-8 h-8 rounded-xl bg-[#2DD4BF]/20 text-[#2DD4BF] flex items-center justify-center font-bold text-sm border border-[#2DD4BF]/30">
            {step}
          </span>
          <div>
            <span className="text-xs text-[#8B95B0] block uppercase tracking-wider">AstroPath Interactive Demo</span>
            <span className="font-heading font-bold text-white text-sm sm:text-base">
              {step === 1 && 'Step 1: Landing & Consultation Context'}
              {step === 2 && 'Step 2: Post-Consultation Summary'}
              {step === 3 && 'Step 3: 30-Day Journey Plan'}
              {step === 4 && 'Step 4: Daily Micro Check-in'}
              {step === 5 && 'Step 5: AI Insight & Reward'}
              {step === 6 && 'Step 6: Cosmic Share Card'}
              {step === 7 && 'Step 7: Pivotal Escalation & Booking'}
              {step === 8 && 'Step 8: Outcome Loop & Adaptive Feedback'}
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {step > 1 && (
            <button
              onClick={() => setStep(step - 1)}
              className="p-2 rounded-xl bg-[#151C30] text-[#8B95B0] hover:text-white border border-[#1F293D] transition-all"
              title="Previous Step"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}
          <span className="text-xs text-[#8B95B0] px-2 font-mono">0{step} / 08</span>
          {step < 8 && (
            <button
              onClick={() => setStep(step + 1)}
              className="p-2 rounded-xl bg-[#2DD4BF] text-[#080B1A] font-bold hover:bg-[#25B8A5] transition-all"
              title="Next Step"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* STEP 1: LANDING */}
      {step === 1 && (
        <div className="relative rounded-3xl p-8 sm:p-12 overflow-hidden bg-gradient-to-br from-[#121829] via-[#0F1629] to-[#080B1A] border border-[#1F293D] shadow-2xl text-center">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#2DD4BF]/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-xl mx-auto space-y-6">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#2DD4BF]/15 text-[#2DD4BF] border border-[#2DD4BF]/30 text-xs font-bold uppercase tracking-wider">
              AI-Assisted • Human-Led Continuity Layer
            </span>
            
            <h1 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-white leading-tight">
              Your Consultation <span className="text-[#2DD4BF]">Doesn&apos;t End</span> When the Chat Closes.
            </h1>
            
            <p className="text-base sm:text-lg text-[#8B95B0] leading-relaxed">
              Personalised by AI. Grounded in your human astrologer&apos;s guidance. AstroPath converts your 15-minute session into a continuous 30-day guidance path that tracks real-world progress and outcome signals.
            </p>

            {/* Demo Persona Card & Personalised Consultation Input */}
            <div className="bg-[#151C30] border border-[#222E48] rounded-2xl p-5 text-left max-w-lg mx-auto my-6 space-y-4 shadow-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-[#F4A830]/20 text-[#F4A830] font-bold flex items-center justify-center font-heading">
                  P
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">User Profile: Priya (27) • Taurus</h4>
                  <span className="text-xs text-[#8B95B0]">Consulted: Astrologer Kavita (Vedic Expert)</span>
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-semibold text-[#8B95B0] mb-1.5 uppercase tracking-wider">
                  Test Any Consultation Concern:
                </label>
                <input
                  type="text"
                  value={customConcern}
                  onChange={(e) => setCustomConcern(e.target.value)}
                  placeholder="e.g. Transitioning from marketing to product strategy"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#080B1A] border border-[#2A3752] text-sm text-white focus:outline-none focus:border-[#2DD4BF]"
                />
                
                {/* Safe Product Presets */}
                <div className="flex flex-wrap gap-2 mt-2.5">
                  <span className="text-[11px] text-[#8B95B0] self-center mr-1">Presets:</span>
                  <button
                    type="button"
                    onClick={() => setCustomConcern('Transitioning from marketing to AI product strategy')}
                    className="text-xs px-2.5 py-1 rounded-lg bg-[#080B1A] hover:bg-[#1A243B] text-[#2DD4BF] border border-[#2DD4BF]/30 transition-all"
                  >
                    💼 Career Transition
                  </button>
                  <button
                    type="button"
                    onClick={() => setCustomConcern('Navigating relationship goals & decision readiness')}
                    className="text-xs px-2.5 py-1 rounded-lg bg-[#080B1A] hover:bg-[#1A243B] text-[#F4A830] border border-[#F4A830]/30 transition-all"
                  >
                    ❤️ Relationship Clarity
                  </button>
                  <button
                    type="button"
                    onClick={() => setCustomConcern('Evaluating relocation timing & visa interview readiness')}
                    className="text-xs px-2.5 py-1 rounded-lg bg-[#080B1A] hover:bg-[#1A243B] text-[#9333EA] border border-[#9333EA]/30 transition-all"
                  >
                    ✈️ Relocation & Visa
                  </button>
                </div>
              </div>

              <button
                onClick={handleGenerateAI}
                disabled={isGeneratingAI}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#2DD4BF] to-[#1FB8A6] text-[#080B1A] font-bold text-sm shadow-lg shadow-[#2DD4BF]/20 hover:scale-[1.01] transition-all flex items-center justify-center space-x-2"
              >
                <Bot className="w-4 h-4" />
                <span>{isGeneratingAI ? 'Building Personalised Path with Gemini...' : 'Build My Personalised AstroPath'}</span>
              </button>
            </div>

            <div className="flex justify-center">
              <button
                onClick={() => setStep(2)}
                className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-[#1E2942] text-[#F0EDE8] border border-[#2A3752] hover:bg-[#25324D] transition-all text-sm font-semibold"
              >
                <span>Or View Interactive Demo Flow</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>
            </div>

            {/* Architecture & Ethics Disclaimers */}
            <div className="pt-4 border-t border-[#1F293D] text-[11px] text-[#8B95B0] space-y-1 max-w-lg mx-auto">
              <p>📌 <strong>Prototype Architecture Note:</strong> AI generation is demonstrated client-side for the hackathon demo. Production architecture routes requests through a secure server-side endpoint with authentication, rate limiting, and privacy controls.</p>
              <p>⚖️ <strong>Ethics & Product Safety:</strong> AstroPath provides reflective guidance and post-consultation continuity, not professional medical, legal, or financial advice.</p>
            </div>
          </div>
        </div>
      )}

      {/* STEP 2: POST-CONSULTATION SUMMARY */}
      {step === 2 && (
        <div className="bg-[#0F1629] border border-[#1F293D] rounded-3xl p-6 sm:p-10 space-y-8 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#1F293D] pb-6 gap-4">
            <div>
              <span className="text-xs text-[#F4A830] uppercase font-bold tracking-wider">Post-Consultation Summary {aiJourney ? '(Gemini AI Live)' : ''}</span>
              <h2 className="text-2xl font-heading font-bold text-white mt-1">Session with Astrologer Kavita</h2>
            </div>
            <div className="flex items-center space-x-2 bg-[#151C30] px-4 py-2 rounded-xl border border-[#1F293D]">
              <Calendar className="w-4 h-4 text-[#2DD4BF]" />
              <span className="text-xs text-[#F0EDE8]">Aug 13, 2026 • 15 min chat</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#151C30] p-5 rounded-2xl border border-[#1F293D]">
              <span className="text-xs text-[#8B95B0] block mb-1">Primary Life Concern</span>
              <span className="font-semibold text-white text-base">Custom Concern</span>
              <p className="text-xs text-[#8B95B0] mt-2">&ldquo;{aiJourney ? aiJourney.summary : customConcern}&rdquo;</p>
            </div>
            <div className="bg-[#151C30] p-5 rounded-2xl border border-[#1F293D]">
              <span className="text-xs text-[#8B95B0] block mb-1">Astrologer Guidance</span>
              <span className="font-semibold text-[#F4A830] text-base">Kavita&apos;s Core Advice</span>
              <p className="text-xs text-[#8B95B0] mt-2">{aiJourney ? aiJourney.keyGuidance : 'Focus on research, portfolio alignment and validation before committing to the transition.'}</p>
            </div>
            <div className="bg-[#151C30] p-5 rounded-2xl border border-[#1F293D]">
              <span className="text-xs text-[#8B95B0] block mb-1">Recommended Action</span>
              <span className="font-semibold text-[#2DD4BF] text-base">30-Day Preparation</span>
              <p className="text-xs text-[#8B95B0] mt-2">Structured 30-day milestone path activated for daily tracking.</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#151C30] to-[#1C1530] p-6 rounded-2xl border border-[#2A3752] flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-heading font-bold text-white text-lg mb-1">Turn this advice into an active 30-day journey</h3>
              <p className="text-xs text-[#8B95B0]">AstroPath will automatically schedule daily check-ins and milestone reviews aligned with your astrologer&apos;s guidance.</p>
            </div>
            <button
              onClick={() => setStep(3)}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#2DD4BF] text-[#080B1A] font-bold text-sm hover:bg-[#25B8A5] transition-all shrink-0 flex items-center justify-center space-x-2"
            >
              <span>Start 30-Day Journey Plan</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: JOURNEY PLAN DASHBOARD */}
      {step === 3 && (
        <div className="bg-[#0F1629] border border-[#1F293D] rounded-3xl p-6 sm:p-10 space-y-8 shadow-xl">
          <div className="flex items-center justify-between border-b border-[#1F293D] pb-6">
            <div>
              <span className="text-xs text-[#2DD4BF] uppercase font-bold tracking-wider">AstroPath Dashboard</span>
              <h2 className="text-2xl font-heading font-bold text-white mt-1">Priya&apos;s Custom Guidance Journey</h2>
            </div>
            <div className="text-right">
              <span className="text-xs text-[#8B95B0] block">Journey Progress</span>
              <span className="text-lg font-bold text-[#F4A830]">Day 1 / 30</span>
            </div>
          </div>

          {/* Timeline Visualiser */}
          <div className="relative py-4">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-[#1F293D] -translate-y-1/2 hidden sm:block" />
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 relative z-10">
              {aiJourney && aiJourney.milestones ? (
                aiJourney.milestones.map((m: any, idx: number) => (
                  <div key={idx} className={`p-4 rounded-2xl border ${idx === 0 ? 'bg-[#151C30] border-2 border-[#2DD4BF] shadow-lg shadow-[#2DD4BF]/10' : 'bg-[#151C30]/60 border-[#1F293D]'}`}>
                    <span className={`text-xs font-bold block mb-1 ${idx === 0 ? 'text-[#2DD4BF]' : 'text-[#8B95B0]'}`}>{m.day.toUpperCase()}</span>
                    <h4 className="font-semibold text-white text-sm mb-1">{m.title}</h4>
                    <p className="text-xs text-[#8B95B0]">{m.description}</p>
                    <div className="mt-3">
                      <span className={`text-xs font-bold ${idx === 0 ? 'inline-block px-2 py-0.5 rounded bg-[#2DD4BF]/20 text-[#2DD4BF]' : 'text-[#8B95B0]'}`}>
                        {idx === 0 ? 'Active Today' : 'Upcoming'}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <>
                  <div className="bg-[#151C30] p-4 rounded-2xl border-2 border-[#2DD4BF] shadow-lg shadow-[#2DD4BF]/10">
                    <span className="text-xs text-[#2DD4BF] font-bold block mb-1">TODAY • DAY 1</span>
                    <h4 className="font-semibold text-white text-sm mb-1">Initial Alignment</h4>
                    <p className="text-xs text-[#8B95B0]">Setting intention & career readiness check-in.</p>
                    <div className="mt-3">
                      <span className="inline-block px-2 py-0.5 rounded bg-[#2DD4BF]/20 text-[#2DD4BF] text-xs font-bold">Active Today</span>
                    </div>
                  </div>

                  <div className="bg-[#151C30]/60 p-4 rounded-2xl border border-[#1F293D]">
                    <span className="text-xs text-[#8B95B0] font-bold block mb-1">DAY 7</span>
                    <h4 className="font-semibold text-white text-sm mb-1">Skill Gap Review</h4>
                    <p className="text-xs text-[#8B95B0]">Evaluating portfolio prep & networking.</p>
                    <div className="mt-3">
                      <span className="text-xs text-[#8B95B0]">Upcoming</span>
                    </div>
                  </div>

                  <div className="bg-[#151C30]/60 p-4 rounded-2xl border border-[#1F293D]">
                    <span className="text-xs text-[#F4A830] font-bold block mb-1">DAY 15 • REVIEW</span>
                    <h4 className="font-semibold text-white text-sm mb-1">Decision Review</h4>
                    <p className="text-xs text-[#8B95B0]">Astrologer-recommended review window — evaluate your research and determine readiness to commit.</p>
                    <div className="mt-3">
                      <span className="text-xs text-[#F4A830]">Astrologer-Provided Timing</span>
                    </div>
                  </div>

                  <div className="bg-[#151C30]/60 p-4 rounded-2xl border border-[#1F293D]">
                    <span className="text-xs text-[#8B95B0] font-bold block mb-1">DAY 30</span>
                    <h4 className="font-semibold text-white text-sm mb-1">Transition Review</h4>
                    <p className="text-xs text-[#8B95B0]">Follow-up consultation with Kavita.</p>
                    <div className="mt-3">
                      <span className="text-xs text-[#8B95B0]">Milestone</span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="bg-[#151C30] p-6 rounded-2xl border border-[#1F293D] flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-[#F4A830]/20 text-[#F4A830] flex items-center justify-center font-bold">
                ☿
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">Today&apos;s Astrologer Reminder</h4>
                <p className="text-xs text-[#8B95B0] mt-0.5">{aiJourney ? aiJourney.planetaryNudge : 'Kavita\'s guidance for today: Focus on one concrete research step. Clarity comes from action, not waiting.'}</p>
              </div>
            </div>
            <button
              onClick={() => setStep(4)}
              className="px-5 py-2.5 rounded-xl bg-[#F4A830] text-[#080B1A] font-bold text-xs hover:bg-[#E09420] transition-all shrink-0 ml-4"
            >
              Start Daily Check-in →
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: DAILY MICRO CHECK-IN */}
      {step === 4 && (
        <div className="bg-[#0F1629] border border-[#1F293D] rounded-3xl p-6 sm:p-10 space-y-8 shadow-xl">
          <div className="flex items-center justify-between border-b border-[#1F293D] pb-6">
            <div>
              <span className="text-xs text-[#F4A830] uppercase font-bold tracking-wider">Day 1 Micro Check-In</span>
              <h2 className="text-2xl font-heading font-bold text-white mt-1">45-Second Reflection</h2>
            </div>
            <span className="text-xs bg-[#2DD4BF]/15 text-[#2DD4BF] px-3 py-1 rounded-full font-semibold border border-[#2DD4BF]/30">
              Streak: 1 Day 🔥
            </span>
          </div>

          <div className="space-y-6 max-w-xl mx-auto">
            <div className="bg-[#151C30] p-6 rounded-2xl border border-[#1F293D]">
              <label className="block text-sm font-semibold text-white mb-3">
                On a scale of 1 to 5, how certain do you feel about your career direction today?
              </label>
              
              <div className="flex items-center justify-between text-xs text-[#8B95B0] mb-2 px-1">
                <span>1 (Uncertain)</span>
                <span className="text-lg font-bold text-[#F4A830]">{sliderValue} / 5</span>
                <span>5 (Extremely Confident)</span>
              </div>
              
              <input
                type="range"
                min="1"
                max="5"
                value={sliderValue}
                onChange={(e) => setSliderValue(Number(e.target.value))}
                className="w-full h-2 bg-[#080B1A] rounded-lg appearance-none cursor-pointer accent-[#F4A830]"
              />
            </div>

            <div className="bg-[#151C30] p-5 rounded-2xl border border-[#1F293D] text-xs space-y-2">
              <span className="text-[#2DD4BF] font-semibold block">Astrologer Kavita&apos;s Reminder:</span>
              <p className="text-[#8B95B0]">
                &ldquo;Do not rush the transition. Use this week to gather intelligence and align your portfolio.&rdquo;
              </p>
            </div>

            <button
              onClick={() => setStep(5)}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-[#F4A830] to-[#E09420] text-[#080B1A] font-bold text-base shadow-lg shadow-[#F4A830]/20 hover:scale-[1.01] transition-all flex items-center justify-center space-x-2"
            >
              <span>Complete Check-in</span>
              <CheckCircle2 className="w-5 h-5 ml-1" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 5: INSIGHT & REWARD */}
      {step === 5 && (
        <div className="bg-[#0F1629] border border-[#1F293D] rounded-3xl p-6 sm:p-10 space-y-8 shadow-xl text-center">
          <div className="w-16 h-16 rounded-3xl bg-[#2DD4BF]/20 text-[#2DD4BF] flex items-center justify-center mx-auto border border-[#2DD4BF]/30 shadow-lg shadow-[#2DD4BF]/20">
            <Sparkles className="w-8 h-8" />
          </div>

          <div className="max-w-lg mx-auto space-y-3">
            <span className="text-xs text-[#2DD4BF] uppercase font-bold tracking-wider">Day 1 Check-In Logged</span>
            <h2 className="text-2xl font-heading font-bold text-white">Your Cosmic Consistency Score: 85%</h2>
            <p className="text-sm text-[#8B95B0]">
              You scored your certainty at {sliderValue}/5. Astrologer Kavita&apos;s journey algorithm notes you are in the optimal reflection phase before the Saturn direct transit.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <button
              onClick={() => setStep(6)}
              className="px-6 py-3 rounded-xl bg-[#2DD4BF] text-[#080B1A] font-bold text-sm hover:bg-[#25B8A5] transition-all flex items-center space-x-2 shadow-lg shadow-[#2DD4BF]/20"
            >
              <Share2 className="w-4 h-4" />
              <span>Generate Shareable Cosmic Card</span>
            </button>
            <button
              onClick={() => setStep(7)}
              className="px-6 py-3 rounded-xl bg-[#151C30] text-white border border-[#1F293D] hover:bg-[#1E2942] transition-all text-sm font-semibold flex items-center space-x-2"
            >
              <span>View Follow-up Options</span>
              <ArrowRight className="w-4 h-4 text-[#8B95B0]" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 6: SHARE CARD */}
      {step === 6 && (
        <div className="bg-[#0F1629] border border-[#1F293D] rounded-3xl p-6 sm:p-10 space-y-8 shadow-xl">
          <div className="text-center max-w-md mx-auto">
            <span className="text-xs text-[#F4A830] uppercase font-bold tracking-wider">Viral Growth Loop</span>
            <h2 className="text-2xl font-heading font-bold text-white mt-1">Share Your Journey Milestone</h2>
            <p className="text-xs text-[#8B95B0] mt-1">Designed for Instagram Stories & WhatsApp native sharing</p>
          </div>

          {/* The Shareable Card Preview */}
          <div className="max-w-md mx-auto bg-gradient-to-br from-[#1A1035] via-[#0D1B3E] to-[#150D2E] p-8 rounded-3xl border border-[#F4A830]/30 shadow-2xl relative overflow-hidden text-center space-y-6">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#F4A830]/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center justify-between text-xs text-[#8B95B0] border-b border-white/10 pb-4">
              <span className="font-heading font-bold text-[#F4A830]">ASTROLIVE • ASTROPATH</span>
              <span>Day 1 of 30</span>
            </div>

            <div className="space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-[#F4A830]/20 text-[#F4A830] font-heading font-bold text-xl flex items-center justify-center mx-auto border border-[#F4A830]/30">
                P
              </div>
              <h3 className="font-heading font-bold text-white text-lg">Priya&apos;s Career Transition Path</h3>
              <p className="text-xs text-[#F0EDE8] italic px-4">
                &ldquo;Do not rush the transition. Use this week to gather intelligence and align your portfolio.&rdquo;
              </p>
              <div className="text-[10px] text-[#2DD4BF] font-mono">
                🌟 Astrologer Kavita • AstroLive Verified
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-[#8B95B0]">
              <span>Scan to start your 30-day journey</span>
              <span className="px-2.5 py-1 rounded-full bg-[#F4A830] text-[#080B1A] font-bold">astrolive.app</span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={handleShare}
              className="px-6 py-3 rounded-xl bg-[#2DD4BF] text-[#080B1A] font-bold text-sm hover:bg-[#25B8A5] transition-all flex items-center space-x-2"
            >
              <Share2 className="w-4 h-4" />
              <span>{isShared ? 'Link Copied to Clipboard! ✨' : 'Copy Shareable Insight Card'}</span>
            </button>
            <button
              onClick={() => setStep(7)}
              className="px-6 py-3 rounded-xl bg-[#151C30] text-white border border-[#1F293D] hover:bg-[#1E2942] transition-all text-sm font-semibold"
            >
              Continue to Escalation →
            </button>
          </div>
        </div>
      )}

      {/* STEP 7: ESCALATION & BOOKING */}
      {step === 7 && (
        <div className="bg-[#0F1629] border border-[#1F293D] rounded-3xl p-6 sm:p-10 space-y-8 shadow-xl">
          <div className="flex items-center space-x-3 bg-[#F4A830]/10 border border-[#F4A830]/30 p-4 rounded-2xl">
            <Clock className="w-6 h-6 text-[#F4A830] shrink-0" />
            <div>
              <h4 className="font-bold text-white text-sm">🔔 High-Intent Moment Detected</h4>
              <p className="text-xs text-[#8B95B0]">Your journey has reached a key decision window — your astrologer flagged this as the time to review progress and determine next steps.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#151C30] p-6 rounded-2xl border border-[#1F293D] space-y-4">
              <span className="text-xs text-[#2DD4BF] uppercase font-bold tracking-wider">Revenue Loop #1</span>
              <h3 className="font-heading font-bold text-white text-lg">Follow-up Consultation with Kavita</h3>
              <p className="text-xs text-[#8B95B0] leading-relaxed">
                Users reaching this high-intent milestone benefit most from reviewing their 30-day progress with their astrologer. This is AstroPath's primary conversion trigger — routing the right users back at the right moment.
              </p>
              <div className="flex items-center justify-between pt-2">
                <span className="text-lg font-bold text-white">₹149 <span className="text-xs text-[#8B95B0] font-normal">(Special Journey Rate)</span></span>
                <button
                  onClick={() => setIsBooked(true)}
                  className={`px-5 py-2.5 rounded-xl font-bold text-xs transition-all ${
                    isBooked
                      ? 'bg-[#2DD4BF] text-[#080B1A]'
                      : 'bg-[#F4A830] text-[#080B1A] hover:bg-[#E09420]'
                  }`}
                >
                  {isBooked ? '✓ Follow-up Booked Successfully!' : 'Book Follow-up Call'}
                </button>
              </div>
            </div>

            <div className="bg-[#151C30] p-6 rounded-2xl border border-[#1F293D] space-y-4">
              <span className="text-xs text-[#F4A830] uppercase font-bold tracking-wider">Revenue Loop #2</span>
              <h3 className="font-heading font-bold text-white text-lg">AstroPath Journey Subscription</h3>
              <p className="text-xs text-[#8B95B0] leading-relaxed">
                Unlock unlimited daily check-ins, automated transit alerts, and milestone reports for all life areas.
              </p>
              <div className="flex items-center justify-between pt-2">
                <span className="text-lg font-bold text-white">₹299 <span className="text-xs text-[#8B95B0] font-normal">/ month</span></span>
                <span className="px-3 py-2 rounded-xl bg-[#2DD4BF]/15 text-[#2DD4BF] font-bold text-xs border border-[#2DD4BF]/30">
                  Active Subscriber Tier
                </span>
              </div>
            </div>
          </div>

          <div className="flex justify-center pt-2">
            <button
              onClick={() => setStep(8)}
              className="px-6 py-3 rounded-xl bg-[#2DD4BF] text-[#080B1A] font-bold text-sm hover:bg-[#25B8A5] transition-all flex items-center space-x-2"
            >
              <span>Continue to Step 8: Outcome Loop</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="text-center pt-2">
            <button
              onClick={() => setStep(1)}
              className="inline-flex items-center space-x-2 text-xs text-[#8B95B0] hover:text-white transition-all"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Restart AstroPath Prototype Demo</span>
            </button>
          </div>
        </div>
      )}

      {/* STEP 8: OUTCOME LOOP & ADAPTIVE FEEDBACK */}
      {step === 8 && (
        <div className="bg-[#0F1629] border border-[#1F293D] rounded-3xl p-6 sm:p-10 space-y-8 shadow-xl">
          <div className="text-center max-w-lg mx-auto space-y-2">
            <span className="text-xs text-[#2DD4BF] uppercase font-bold tracking-wider">Closed-Loop Moat & Adaptive Engine</span>
            <h2 className="text-2xl font-heading font-bold text-white">Step 8: Outcome Loop & Adaptive Feedback</h2>
            <p className="text-sm text-[#8B95B0]">
              AstroPath converts consultation guidance into self-reported real-world outcome signals — adapting your journey dynamically and pre-qualifying follow-up sessions at the right moment.
            </p>
          </div>

          <div className="bg-[#151C30] border border-[#222E48] p-6 rounded-2xl space-y-5 max-w-lg mx-auto">
            <h4 className="font-bold text-white text-sm">"What's changed since your consultation with Kavita?"</h4>
            
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setOutcomeSelection('progress')}
                className={`w-full text-left p-4 rounded-xl transition-all flex items-center justify-between border ${
                  outcomeSelection === 'progress'
                    ? 'bg-[#2DD4BF]/10 border-[#2DD4BF]'
                    : 'bg-[#080B1A] border-[#2A3752] hover:border-[#2DD4BF]/50'
                }`}
              >
                <div>
                  <div className="font-bold text-white text-xs">✅ I made progress / followed Kavita&apos;s advice</div>
                  <div className="text-[11px] text-[#8B95B0] mt-0.5">Applied guidance to job research; waiting for Saturn direct</div>
                </div>
                <span className="text-xs text-[#2DD4BF] font-mono font-bold">+50 pts</span>
              </button>

              <button
                type="button"
                onClick={() => setOutcomeSelection('changed')}
                className={`w-full text-left p-4 rounded-xl transition-all flex items-center justify-between border ${
                  outcomeSelection === 'changed'
                    ? 'bg-[#F4A830]/10 border-[#F4A830]'
                    : 'bg-[#080B1A] border-[#2A3752] hover:border-[#F4A830]/50'
                }`}
              >
                <div>
                  <div className="font-bold text-white text-xs">⚡ Something unexpected changed in my situation</div>
                  <div className="text-[11px] text-[#8B95B0] mt-0.5">Received a new offer deadline; timeline shifted</div>
                </div>
                <span className="text-xs text-[#F4A830] font-mono font-bold">Adapts Plan</span>
              </button>

              <button
                type="button"
                onClick={() => setOutcomeSelection('urgent')}
                className={`w-full text-left p-4 rounded-xl transition-all flex items-center justify-between border ${
                  outcomeSelection === 'urgent'
                    ? 'bg-[#9333EA]/10 border-[#9333EA]'
                    : 'bg-[#080B1A] border-[#2A3752] hover:border-[#9333EA]/50'
                }`}
              >
                <div>
                  <div className="font-bold text-white text-xs">🚨 I need urgent clarification from Kavita</div>
                  <div className="text-[11px] text-[#8B95B0] mt-0.5">Book express 10-minute follow-up consultation</div>
                </div>
                <span className="text-xs text-[#9333EA] font-mono font-bold">Express Call</span>
              </button>
            </div>

            {/* Dynamic Adaptive Feedback Box */}
            {outcomeSelection === 'progress' && (
              <div className="p-4 rounded-xl bg-[#2DD4BF]/10 border border-[#2DD4BF]/30 text-left space-y-3 animate-fadeIn">
                <div className="font-bold text-[#2DD4BF] text-xs flex items-center space-x-1.5">
                  <span>🎉 Milestone Progress Logged — Journey Advanced!</span>
                </div>
                <p className="text-xs text-[#8B95B0]">Kavita&apos;s guidance is working. Your path continues to the next phase.</p>
                <div className="bg-[#0A0E1A] border border-[#2DD4BF]/20 rounded-xl p-3 space-y-1">
                  <div className="text-[10px] text-[#2DD4BF] font-bold uppercase tracking-wider">→ Next Milestone Unlocked</div>
                  <div className="font-bold text-white text-xs">Day 15 · Decision Window</div>
                  <div className="text-[11px] text-[#8B95B0]">Optimal review window opens — prepare your final evaluation criteria and present to your mentor.</div>
                </div>
                <div className="text-[11px] text-[#2DD4BF] font-mono">Consistency Score: 90% · +50 pts earned</div>
              </div>
            )}

            {outcomeSelection === 'changed' && (
              <div className="text-left space-y-3 animate-fadeIn">
                <div className="p-4 rounded-xl bg-[#F4A830]/10 border border-[#F4A830]/30 space-y-2">
                  <div className="font-bold text-[#F4A830] text-xs">⚡ Situation change detected — AstroPath is adapting your journey.</div>
                  <div className="text-[11px] text-[#8B95B0]">
                    <strong className="text-[#F0EDE8]">Original concern:</strong> Transitioning from corporate marketing to AI product strategy
                  </div>
                  <div className="text-[11px] text-[#8B95B0]">
                    <strong className="text-[#F4A830]">New development:</strong> Interview opportunity received — timeline has shifted.
                  </div>
                </div>
                <div className="bg-[#0A0E1A] border border-[#F4A830]/20 rounded-xl p-4 space-y-3">
                  <div className="text-[10px] text-[#F4A830] font-bold uppercase tracking-wider">→ Adapted Next 14 Days</div>
                  {[
                    { day: "Day 1–3", title: "Interview Preparation", desc: "Structure your narrative around the transition. Document key achievements from Kavita's guidance." },
                    { day: "Day 4–7", title: "Research & Validation", desc: "Validate role alignment with your stated goals. Prepare your 3 core questions for the interview panel." },
                    { day: "Day 14", title: "Decision Clarity Review", desc: "Outcome check-in with AstroPath. If clarity is high, commit. If uncertain, consult Kavita before deciding." }
                  ].map((m, i) => (
                    <div key={i} className="flex space-x-3 items-start">
                      <div className="text-[10px] text-[#F4A830] font-mono font-bold whitespace-nowrap pt-0.5">{m.day}</div>
                      <div>
                        <div className="text-xs font-bold text-white">{m.title}</div>
                        <div className="text-[11px] text-[#8B95B0]">{m.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setStep(7)}
                  className="w-full py-2.5 rounded-lg bg-[#F4A830] text-[#080B1A] font-bold text-xs hover:opacity-90 transition-all"
                >
                  Continue Adapted Journey →
                </button>
              </div>
            )}

            {outcomeSelection === 'urgent' && (
              <div className="p-4 rounded-xl bg-[#9333EA]/10 border border-[#9333EA]/30 text-left space-y-3 animate-fadeIn">
                <div className="font-bold text-[#C084FC] text-xs flex items-center space-x-1.5">
                  <span>🚨 Contextual Escalation Triggered</span>
                </div>
                <p className="text-xs text-[#F0EDE8]">
                  Kavita has your updated journey history. A 10-minute priority follow-up window is available before your deadline.
                </p>
                <button
                  onClick={() => setIsBooked(true)}
                  className="w-full py-2.5 rounded-lg bg-[#9333EA] text-white font-bold text-xs hover:bg-[#7E22CE] transition-all"
                >
                  {isBooked ? '✓ Express Consultation Booked!' : 'Book Express Follow-up (₹149)'}
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setStep(1)}
              className="px-6 py-3 rounded-xl bg-[#2DD4BF] text-[#080B1A] font-bold text-sm hover:bg-[#25B8A5] transition-all flex items-center space-x-2 shadow-lg shadow-[#2DD4BF]/20"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Restart Demo Journey</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
