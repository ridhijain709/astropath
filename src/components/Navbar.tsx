import React from 'react';
import { ActiveTab } from '../types';
import { Shield, Sparkles, FileText, Award, Calendar, User } from 'lucide-react';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#080B1A]/80 border-b border-[#1F293D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand & Hackathon Tag */}
        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F4A830] to-[#7B5EA7] flex items-center justify-center shadow-lg shadow-[#F4A830]/20">
            <Sparkles className="w-5 h-5 text-white animate-spin-slow" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-heading font-bold text-xl tracking-wide bg-gradient-to-r from-[#F0EDE8] via-[#F4A830] to-[#2DD4BF] bg-clip-text text-transparent">
                ASTROPATH
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-[#F4A830]/10 text-[#F4A830] border border-[#F4A830]/20 font-medium">
                ASTROHACK 2026
              </span>
            </div>
            <div className="flex items-center space-x-3 text-xs text-[#8B95B0] mt-0.5">
              <span className="flex items-center"><User className="w-3 h-3 mr-1 text-[#F4A830]" /> Ridhi Jain (Solo)</span>
              <span>•</span>
              <span className="flex items-center"><Calendar className="w-3 h-3 mr-1 text-[#2DD4BF]" /> Due: 20 Aug 2026</span>
              <span>•</span>
              <span className="hidden sm:flex items-center text-[#F4A830]"><Award className="w-3 h-3 mr-1" /> ₹1 Lakh Prize</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center space-x-1 sm:space-x-2">
          <button
            onClick={() => setActiveTab('prototype')}
            className={`flex items-center space-x-2 px-3 sm:px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'prototype'
                ? 'bg-[#151C30] text-[#2DD4BF] border border-[#2DD4BF]/30 shadow-md shadow-[#2DD4BF]/10'
                : 'text-[#8B95B0] hover:text-[#F0EDE8] hover:bg-[#151C30]/50'
            }`}
          >
            <Sparkles className="w-4 h-4 text-[#2DD4BF]" />
            <span className="hidden md:inline font-bold">Product Prototype</span>
            <span className="md:hidden font-bold">Prototype</span>
          </button>

          <button
            onClick={() => setActiveTab('report')}
            className={`flex items-center space-x-2 px-3 sm:px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'report'
                ? 'bg-[#151C30] text-[#9333EA] border border-[#9333EA]/30 shadow-md shadow-[#9333EA]/10'
                : 'text-[#8B95B0] hover:text-[#F0EDE8] hover:bg-[#151C30]/50'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span className="hidden md:inline">Strategy Report (12-Page)</span>
            <span className="md:hidden">Report</span>
          </button>

          <button
            onClick={() => setActiveTab('warroom')}
            className={`flex items-center space-x-2 px-3 sm:px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'warroom'
                ? 'bg-[#151C30] text-[#F4A830] border border-[#F4A830]/30 shadow-md shadow-[#F4A830]/10'
                : 'text-[#8B95B0] hover:text-[#F0EDE8] hover:bg-[#151C30]/50'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span className="hidden md:inline">Teardown & Strategy</span>
            <span className="md:hidden">Teardown</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
