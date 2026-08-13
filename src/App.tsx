/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ActiveTab } from './types';
import { Navbar } from './components/Navbar';
import { Starfield } from './components/Starfield';
import { WarRoomDashboard } from './components/WarRoomDashboard';
import { AstroPathPrototype } from './components/AstroPathPrototype';
import { ReportViewer } from './components/ReportViewer';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('prototype');

  return (
    <div className="min-h-screen bg-[#080B1A] text-[#F0EDE8] relative overflow-x-hidden">
      <Starfield />
      
      <div className="print:hidden">
        <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 relative z-10">
        {activeTab === 'warroom' && <WarRoomDashboard setActiveTab={setActiveTab} />}
        {activeTab === 'prototype' && <AstroPathPrototype />}
        {activeTab === 'report' && <ReportViewer />}
      </main>

      <footer className="print:hidden border-t border-[#1F293D] bg-[#080B1A]/90 py-8 mt-20 relative z-10 text-center text-xs text-[#8B95B0]">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p>ASTROHACK 2026 — Master War Room & Winning Prototype by Ridhi Jain (Solo Participant)</p>
          <p className="text-[10px] text-[#8B95B0]/70">
            AstroPath Post-Consultation Journey Layer for AstroLive • Built with React, TypeScript & Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
}

