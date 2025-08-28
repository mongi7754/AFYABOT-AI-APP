import React, { useState } from 'react';
import { Header } from './components/Header';
import { SymptomChecker } from './components/SymptomChecker';
import { FacilityLocator } from './components/FacilityLocator';
import { Dashboard } from './components/Dashboard';
import { TeleConsult } from './components/TeleConsult';
import { SymptomCheckResult } from './types';

function App() {
  const [currentTab, setCurrentTab] = useState('symptoms');
  const [symptomResults, setSymptomResults] = useState<SymptomCheckResult | null>(null);

  const renderContent = () => {
    switch (currentTab) {
      case 'symptoms':
        return (
          <SymptomChecker 
            onResultsChange={setSymptomResults}
          />
        );
      case 'facilities':
        return (
          <FacilityLocator 
            prioritizeEmergency={symptomResults?.shouldSeekImmediate}
          />
        );
      case 'dashboard':
        return <Dashboard />;
      case 'teleconsult':
        return <TeleConsult />;
      default:
        return <SymptomChecker onResultsChange={setSymptomResults} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        currentTab={currentTab} 
        onTabChange={setCurrentTab}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentTab === 'dashboard' ? (
          renderContent()
        ) : (
          <div className="max-w-4xl mx-auto">
            {renderContent()}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">AfyaBot</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                AI-powered health assistance for Kenya. Get reliable health guidance, 
                find nearby facilities, and connect with healthcare professionals.
              </p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Services</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>AI Symptom Checker</li>
                <li>Health Facility Locator</li>
                <li>Tele-Consultation</li>
                <li>Health Analytics</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Emergency</h4>
              <div className="text-sm text-gray-600 space-y-2">
                <p>For medical emergencies, call:</p>
                <p className="font-medium text-red-600">🚨 999 (Kenya Emergency)</p>
                <p className="text-xs text-gray-500 mt-2">
                  AfyaBot is not a replacement for professional medical advice.
                </p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-200 mt-8 pt-6">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <p className="text-sm text-gray-600">
                © 2025 AfyaBot. Made with ❤️ for Kenya's health.
              </p>
              <div className="flex items-center gap-4 mt-4 md:mt-0 text-sm text-gray-600">
                <a href="#" className="hover:text-gray-900">Privacy Policy</a>
                <a href="#" className="hover:text-gray-900">Terms of Service</a>
                <a href="#" className="hover:text-gray-900">Contact</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;