import React, { useState } from 'react';
import { REPORT_PAGES } from '../data/warRoomData';
import { FileText, Download, ChevronLeft, ChevronRight, CheckCircle2, Sparkles } from 'lucide-react';

export const ReportViewer: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<number>(1);

  const handleExportPDF = () => {
    // Trigger browser print dialog — judges can Save as PDF from the print menu
    window.print();
  };

  const pageData = REPORT_PAGES[currentPage - 1];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      {/* Report Header */}
      <div className="bg-[#0F1629] border border-[#1F293D] rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <span className="px-3 py-0.5 rounded-full bg-[#9333EA]/20 text-[#D8B4FE] text-xs font-semibold border border-[#9333EA]/30">
              Project Report • 12 Pages Required
            </span>
            <span className="text-xs text-[#8B95B0]">AstroHack 2026 Submission</span>
          </div>
          <h1 className="text-2xl font-heading font-bold text-white">AstroPath: Post-Consultation Journey Layer</h1>
          <p className="text-xs text-[#8B95B0] mt-1">Author: Ridhi Jain (BBA 2026) • Solo Participant</p>
        </div>

        <button
          onClick={handleExportPDF}
          className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#9333EA] to-[#7928CA] text-white font-bold text-sm shadow-lg shadow-[#9333EA]/20 hover:scale-105 transition-all shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>Print / Save as PDF</span>
        </button>
      </div>

      {/* Page Selector Tabs */}
      <div className="flex overflow-x-auto space-x-2 pb-2 scrollbar-none">
        {REPORT_PAGES.map((p) => (
          <button
            key={p.page}
            onClick={() => setCurrentPage(p.page)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              currentPage === p.page
                ? 'bg-[#9333EA] text-white shadow-md shadow-[#9333EA]/20'
                : 'bg-[#151C30] text-[#8B95B0] hover:text-white border border-[#1F293D]'
            }`}
          >
            Page {p.page}: {p.title.split(' ')[0]}...
          </button>
        ))}
      </div>

      {/* Print-Only Container: Renders ALL 12 Pages sequentially when printing */}
      <div className="hidden print:block space-y-12 text-black bg-white p-8">
        <div className="border-b-2 border-black pb-4 mb-6">
          <h1 className="text-2xl font-bold">AstroPath: Post-Consultation Journey Layer for AstroLive</h1>
          <p className="text-xs">AstroHack 2026 Submission Report • Author: Ridhi Jain (BBA 2026) • Solo Participant</p>
        </div>
        {REPORT_PAGES.map((p) => (
          <div key={p.page} className="page-break-after-always space-y-4 pb-8 border-b border-gray-300">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold uppercase text-purple-700">Section {p.page} of 12</span>
              <span className="text-xs font-mono text-gray-500">AstroPath Report</span>
            </div>
            <h2 className="text-xl font-bold text-gray-900">{p.title}</h2>
            <div className="text-sm leading-relaxed text-gray-800 whitespace-pre-line">
              {p.content}
            </div>
          </div>
        ))}
      </div>

      {/* Screen View: Report Document Sheet */}
      <div className="print:hidden bg-[#0F1629] border border-[#1F293D] rounded-3xl p-8 sm:p-12 shadow-2xl relative">
        <div className="absolute top-6 right-8 text-xs font-mono text-[#8B95B0] bg-[#151C30] px-3 py-1 rounded-full border border-[#1F293D]">
          Page {currentPage} of 12
        </div>

        <div className="space-y-6 max-w-2xl mx-auto">
          <div className="border-b border-[#1F293D] pb-4">
            <span className="text-xs text-[#9333EA] font-bold uppercase tracking-wider">Section {currentPage}</span>
            <h2 className="text-2xl font-heading font-bold text-white mt-1">{pageData.title}</h2>
          </div>

          <div className="prose prose-invert max-w-none text-[#F0EDE8] text-sm sm:text-base leading-relaxed space-y-4 whitespace-pre-line font-light">
            {pageData.content}
          </div>

          <div className="pt-8 border-t border-[#1F293D] flex items-center justify-between text-xs text-[#8B95B0]">
            <span>AstroHack 2026 Master Submission Document</span>
            <span>Ridhi Jain • Solo Participant</span>
          </div>
        </div>
      </div>

      {/* Pagination Footer */}
      <div className="flex items-center justify-between bg-[#0F1629] border border-[#1F293D] px-6 py-4 rounded-2xl">
        <button
          onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-[#151C30] text-white text-xs font-semibold disabled:opacity-40 hover:bg-[#1E2942] transition-all"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous Page</span>
        </button>

        <span className="text-xs font-semibold text-[#8B95B0]">
          Viewing Page <strong className="text-white">{currentPage}</strong> of 12
        </span>

        <button
          onClick={() => setCurrentPage(Math.min(12, currentPage + 1))}
          disabled={currentPage === 12}
          className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-[#151C30] text-white text-xs font-semibold disabled:opacity-40 hover:bg-[#1E2942] transition-all"
        >
          <span>Next Page</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
