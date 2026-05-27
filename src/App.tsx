import React, { useState } from 'react';
import { TabType } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import BottomNav from './components/BottomNav';
import HomeView from './components/HomeView';
import DepartmentsView from './components/DepartmentsView';
import CampusView from './components/CampusView';
import AdmissionsView from './components/AdmissionsView';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [selectedCollegeId, setSelectedCollegeId] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#f5faff] text-[#151d21] flex flex-col justify-between selection:bg-electric-green selection:text-[#121212]">
      {/* Universal Header */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Screen Router layout */}
      <main className="flex-grow">
        {activeTab === 'home' && (
          <HomeView 
            setActiveTab={setActiveTab} 
            setSelectedCollegeId={setSelectedCollegeId} 
          />
        )}
        {activeTab === 'departments' && (
          <DepartmentsView 
            selectedCollegeId={selectedCollegeId} 
            setSelectedCollegeId={setSelectedCollegeId} 
          />
        )}
        {activeTab === 'campus' && (
          <CampusView />
        )}
        {activeTab === 'admissions' && (
          <AdmissionsView />
        )}
      </main>

      {/* Universal Institutional Footer */}
      <Footer />

      {/* Persistent Mobile Navigation Rail */}
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

