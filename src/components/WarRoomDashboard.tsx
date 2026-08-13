import React, { useState } from 'react';
import { COMPLIANCE_ITEMS, TEARDOWN_ITEMS, COMPETITORS, OPPORTUNITIES } from '../data/warRoomData';
import { CheckCircle2, Clock, ShieldAlert, Zap, TrendingUp, Award, ArrowRight, ExternalLink } from 'lucide-react';
import { ActiveTab } from '../types';

interface WarRoomDashboardProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export const WarRoomDashboard: React.FC<WarRoomDashboardProps> = ({ setActiveTab }) => {
  const [selectedOpportunity, setSelectedOpportunity] = useState<number | null>(null);

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Banner */}
      <div className="relative rounded-3xl p-8 sm:p-12 overflow-hidden bg-gradient-to-br from-[#121829] via-[#0F1629] to-[#0A0E1A] border border-[#1F293D] shadow-2xl">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-[#F4A830]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-[#7B5EA7]/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center space-x-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-[#F4A830]/15 text-[#F4A830] border border-[#F4A830]/30 text-xs font-semibold tracking-wider uppercase">
              AstroHack 2026 Master War Room
            </span>
            <span className="text-xs text-[#8B95B0]">August 13, 2026 — 7 Days to Deadline</span>
          </div>
          
          <h1 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-white mb-6 leading-tight">
            Transforming AstroLive from Transaction to <span className="text-[#F4A830]">Lifelong Journey</span>
          </h1>
          
          <p className="text-base sm:text-lg text-[#8B95B0] mb-8 leading-relaxed">
            Welcome to Ridhi Jain&apos;s individual war room. AstroLive excels at the 15-minute consultation transaction. We identified a key post-consultation continuity opportunity and designed <strong className="text-[#2DD4BF]">AstroPath</strong> — a post-consultation journey layer that turns every chat into an evolving 30-day life guidance path.
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => setActiveTab('prototype')}
              className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#F4A830] to-[#E09420] text-[#080B1A] font-bold shadow-lg shadow-[#F4A830]/25 hover:scale-105 transition-all"
            >
              <Zap className="w-5 h-5" />
              <span>Launch AstroPath Prototype</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>
            <button
              onClick={() => setActiveTab('report')}
              className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-[#151C30] text-[#F0EDE8] border border-[#2A3752] hover:bg-[#1E2942] transition-all font-semibold"
            >
              <span>Read 12-Page Report</span>
              <ExternalLink className="w-4 h-4 ml-1 text-[#8B95B0]" />
            </button>
          </div>
        </div>
      </div>

      {/* Quick Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-2xl bg-[#0F1629] border border-[#1F293D] shadow-lg">
          <div className="text-[#8B95B0] text-xs font-medium uppercase tracking-wider mb-2">Winning Opportunity</div>
          <div className="text-2xl font-heading font-bold text-[#F4A830]">AstroPath Layer</div>
          <div className="text-xs text-[#2DD4BF] mt-1 font-medium">Score: 76 / 90 (Rank #1)</div>
        </div>
        <div className="p-6 rounded-2xl bg-[#0F1629] border border-[#1F293D] shadow-lg">
          <div className="text-[#8B95B0] text-xs font-medium uppercase tracking-wider mb-2">Market Growth</div>
          <div className="text-2xl font-heading font-bold text-white">~$163M → ~$1.8B</div>
          <div className="text-xs text-[#8B95B0] mt-1">49% CAGR by 2030</div>
        </div>
        <div className="p-6 rounded-2xl bg-[#0F1629] border border-[#1F293D] shadow-lg">
          <div className="text-[#8B95B0] text-xs font-medium uppercase tracking-wider mb-2">Revenue Impact</div>
          <div className="text-2xl font-heading font-bold text-[#2DD4BF]">₹299/mo</div>
          <div className="text-xs text-[#8B95B0] mt-1">New recurring subscription tier</div>
        </div>
        <div className="p-6 rounded-2xl bg-[#0F1629] border border-[#1F293D] shadow-lg">
          <div className="text-[#8B95B0] text-xs font-medium uppercase tracking-wider mb-2">Retention Target</div>
          <div className="text-2xl font-heading font-bold text-[#F4A830]">+40% Lift</div>
          <div className="text-xs text-[#8B95B0] mt-1">D30 return rate via micro check-ins</div>
        </div>
      </div>

      {/* Compliance Checklist */}
      <section className="bg-[#0F1629] border border-[#1F293D] rounded-3xl p-6 sm:p-8 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-heading font-bold text-white">Compliance & Submission Checklist</h2>
            <p className="text-xs text-[#8B95B0] mt-1">Tracking all hackathon prerequisites for August 20 deadline</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#2DD4BF]/10 text-[#2DD4BF] text-xs font-semibold border border-[#2DD4BF]/30">
            On Track (Day 1 of 7)
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#1F293D] text-[#8B95B0] text-xs uppercase tracking-wider">
                <th className="pb-3 font-semibold">Requirement</th>
                <th className="pb-3 font-semibold">Status</th>
                <th className="pb-3 font-semibold">Notes / Execution</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1F293D]/50 text-[#F0EDE8]">
              {COMPLIANCE_ITEMS.map((item, idx) => (
                <tr key={idx} className="hover:bg-[#151C30]/40 transition-colors">
                  <td className="py-3.5 font-medium flex items-center space-x-2">
                    {item.status === 'Done' ? (
                      <CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0" />
                    ) : (
                      <Clock className="w-4 h-4 text-[#F4A830] shrink-0" />
                    )}
                    <span>{item.requirement}</span>
                  </td>
                  <td className="py-3.5">
                    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      item.status === 'Done' ? 'bg-[#2DD4BF]/15 text-[#2DD4BF]' : 'bg-[#F4A830]/15 text-[#F4A830]'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="py-3.5 text-[#8B95B0] text-xs">{item.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* AstroLive Forensic Teardown */}
      <section className="bg-[#0F1629] border border-[#1F293D] rounded-3xl p-6 sm:p-8 shadow-xl">
        <div className="mb-6">
          <h2 className="text-xl font-heading font-bold text-white">AstroLive Forensic Teardown</h2>
          <p className="text-xs text-[#8B95B0] mt-1">Stage-by-stage user journey friction and leak analysis</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {TEARDOWN_ITEMS.map((t, idx) => (
            <div key={idx} className="bg-[#151C30]/70 border border-[#222E48] rounded-2xl p-5 flex flex-col justify-between hover:border-[#F4A830]/40 transition-all">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[#F4A830] uppercase tracking-wider">Stage {idx + 1}</span>
                  <span className="text-xs font-semibold text-white bg-[#080B1A] px-2 py-0.5 rounded border border-[#1F293D]">{t.stage}</span>
                </div>
                <div className="space-y-2.5 text-xs text-[#8B95B0]">
                  <div>
                    <span className="text-[#F0EDE8] font-medium block">Current State:</span>
                    <p className="mt-0.5">{t.currentAstroLive}</p>
                  </div>
                  <div>
                    <span className="text-red-400 font-medium block">Friction / Leak:</span>
                    <p className="mt-0.5 text-red-300/90">{t.userFriction}</p>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-[#1F293D] bg-[#080B1A]/40 -mx-5 -mb-5 p-4 rounded-b-2xl">
                <span className="text-[#2DD4BF] font-semibold text-xs block mb-1">Opportunity:</span>
                <p className="text-xs text-[#F0EDE8] font-medium">{t.opportunity}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Competitor Intelligence */}
      <section className="bg-[#0F1629] border border-[#1F293D] rounded-3xl p-6 sm:p-8 shadow-xl">
        <div className="mb-6">
          <h2 className="text-xl font-heading font-bold text-white">Competitor Intelligence Matrix</h2>
          <p className="text-xs text-[#8B95B0] mt-1">Comparing AstroLive against AstroTalk, Co-Star, Melooha, and AskSoma</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#1F293D] text-[#8B95B0] uppercase tracking-wider">
                <th className="pb-3 font-semibold">Behavior / Feature</th>
                <th className="pb-3 font-semibold text-[#F4A830]">AstroLive</th>
                <th className="pb-3 font-semibold">AstroTalk</th>
                <th className="pb-3 font-semibold">Co-Star</th>
                <th className="pb-3 font-semibold">Melooha</th>
                <th className="pb-3 font-semibold">AskSoma</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1F293D]/50 text-[#F0EDE8]">
              {COMPETITORS.map((c, idx) => (
                <tr key={idx} className="hover:bg-[#151C30]/40 transition-colors">
                  <td className="py-3 font-medium text-white">{c.behavior}</td>
                  <td className="py-3 text-[#F4A830] font-semibold bg-[#F4A830]/5">{c.astrolive}</td>
                  <td className="py-3 text-[#8B95B0]">{c.astrotalk}</td>
                  <td className="py-3 text-[#8B95B0]">{c.coStar}</td>
                  <td className="py-3 text-[#8B95B0]">{c.melooha}</td>
                  <td className="py-3 text-[#8B95B0]">{c.askSoma}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Opportunity Scoring Table */}
      <section className="bg-[#0F1629] border border-[#1F293D] rounded-3xl p-6 sm:p-8 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-heading font-bold text-white">Top Scored Opportunities</h2>
            <p className="text-xs text-[#8B95B0] mt-1">Evaluated across 9 distinct criteria (Severity, Frequency, Fit, Uniqueness, Feasibility, Virality, Retention, Revenue)</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#F4A830]/10 text-[#F4A830] text-xs font-bold border border-[#F4A830]/30">
            Winner: #1 AstroPath (76/90)
          </span>
        </div>

        <div className="space-y-3">
          {OPPORTUNITIES.map((opp) => (
            <div
              key={opp.id}
              onClick={() => setSelectedOpportunity(selectedOpportunity === opp.id ? null : opp.id)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                opp.id === 1
                  ? 'bg-gradient-to-r from-[#1E1933] to-[#151C30] border-[#F4A830]/50 shadow-md shadow-[#F4A830]/10'
                  : 'bg-[#151C30]/60 border-[#1F293D] hover:border-[#2A3752]'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${
                    opp.id === 1 ? 'bg-[#F4A830] text-[#080B1A]' : 'bg-[#080B1A] text-[#8B95B0] border border-[#1F293D]'
                  }`}>
                    #{opp.id}
                  </span>
                  <div>
                    <h3 className={`font-semibold text-sm sm:text-base ${opp.id === 1 ? 'text-[#F4A830]' : 'text-white'}`}>
                      {opp.title}
                    </h3>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <span className="text-xs text-[#8B95B0] block">Score</span>
                    <span className={`text-lg font-bold ${opp.id === 1 ? 'text-[#F4A830]' : 'text-[#2DD4BF]'}`}>
                      {opp.total} <span className="text-xs text-[#8B95B0]">/90</span>
                    </span>
                  </div>
                </div>
              </div>

              {selectedOpportunity === opp.id && (
                <div className="mt-4 pt-4 border-t border-[#1F293D] grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-[#8B95B0]">
                  <div>Severity: <span className="text-white font-semibold">{opp.severity}/10</span></div>
                  <div>Frequency: <span className="text-white font-semibold">{opp.frequency}/10</span></div>
                  <div>Strategic Fit: <span className="text-white font-semibold">{opp.fit}/10</span></div>
                  <div>Uniqueness: <span className="text-white font-semibold">{opp.unique}/10</span></div>
                  <div>Feasibility: <span className="text-white font-semibold">{opp.feasible}/10</span></div>
                  <div>Prototypability: <span className="text-white font-semibold">{opp.proto}/10</span></div>
                  <div>Virality: <span className="text-white font-semibold">{opp.viral}/10</span></div>
                  <div>Retention: <span className="text-white font-semibold">{opp.retention}/10</span></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 7-Day Plan & Judge Q&A teaser */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#0F1629] border border-[#1F293D] rounded-3xl p-6 sm:p-8">
          <h3 className="text-lg font-heading font-bold text-white mb-4">7-Day Execution Timeline</h3>
          <div className="space-y-3 text-xs sm:text-sm">
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#151C30] border border-[#1F293D]">
              <span className="font-semibold text-[#2DD4BF]">Day 1 (Aug 13): War Room & Teardown</span>
              <span className="text-xs bg-[#2DD4BF]/20 text-[#2DD4BF] px-2 py-0.5 rounded">Completed ✅</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#151C30] border border-[#1F293D]">
              <span className="font-semibold text-white">Day 2–3 (Aug 14–15): Prototype Build</span>
              <span className="text-xs bg-[#F4A830]/20 text-[#F4A830] px-2 py-0.5 rounded">In Progress 🚀</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#151C30] border border-[#1F293D]">
              <span className="font-semibold text-[#8B95B0]">Day 4–5 (Aug 16–17): Testing & Refinement</span>
              <span className="text-xs bg-[#8B95B0]/20 text-[#8B95B0] px-2 py-0.5 rounded">Queued</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#151C30] border border-[#1F293D]">
              <span className="font-semibold text-[#8B95B0]">Day 6–7 (Aug 18–19): Report & Submission</span>
              <span className="text-xs bg-[#8B95B0]/20 text-[#8B95B0] px-2 py-0.5 rounded">Scheduled</span>
            </div>
          </div>
        </div>

        <div className="bg-[#0F1629] border border-[#1F293D] rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-heading font-bold text-white mb-3">Judge Q&A Preview</h3>
            <p className="text-xs text-[#8B95B0] mb-4">Anticipated judge defense points prepared in war room:</p>
            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-[#151C30] border border-[#1F293D]">
                <strong className="text-[#F4A830] block mb-1">&ldquo;Why would users do daily check-ins?&rdquo;</strong>
                <p className="text-[#8B95B0]">Takes 45 seconds. Focuses on life reflections and real planetary nudges, not complex calculations.</p>
              </div>
              <div className="p-3 rounded-xl bg-[#151C30] border border-[#1F293D]">
                <strong className="text-[#2DD4BF] block mb-1">&ldquo;How does AstroLive monetize this?&rdquo;</strong>
                <p className="text-[#8B95B0]">₹299/mo AstroPath subscription + journey-triggered follow-up consultation bookings at ₹149.</p>
              </div>
            </div>
          </div>
          
          <div className="mt-6 pt-4 border-t border-[#1F293D] flex justify-end">
            <button
              onClick={() => setActiveTab('prototype')}
              className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#2DD4BF] text-[#080B1A] font-bold text-xs hover:bg-[#25B8A5] transition-all"
            >
              <span>Test Prototype Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
