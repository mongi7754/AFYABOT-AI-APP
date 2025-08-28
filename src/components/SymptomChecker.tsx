import React, { useState } from 'react';
import { MessageSquare, AlertTriangle, CheckCircle, Phone, MapPin } from 'lucide-react';
import { SymptomChecker as SymptomCheckerService } from '../services/symptomChecker';
import { SymptomCheckResult } from '../types';

const symptomChecker = new SymptomCheckerService();

interface SymptomCheckerProps {
  onResultsChange?: (results: SymptomCheckResult | null) => void;
}

export const SymptomChecker: React.FC<SymptomCheckerProps> = ({ onResultsChange }) => {
  const [input, setInput] = useState('');
  const [results, setResults] = useState<SymptomCheckResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState('en');

  const handleAnalyze = async () => {
    if (!input.trim()) return;

    setLoading(true);
    setTimeout(() => {
      const analysisResults = symptomChecker.analyzeSymptoms(input);
      setResults(analysisResults);
      onResultsChange?.(analysisResults);
      setLoading(false);
    }, 1500);
  };

  const getUrgencyColor = (level: number) => {
    if (level >= 4) return 'text-red-600 bg-red-50 border-red-200';
    if (level >= 3) return 'text-orange-600 bg-orange-50 border-orange-200';
    return 'text-blue-600 bg-blue-50 border-blue-200';
  };

  const getUrgencyText = (level: number) => {
    if (level >= 4) return 'High Priority - Seek Immediate Care';
    if (level >= 3) return 'Medium Priority - See Doctor Soon';
    return 'Low Priority - Monitor Symptoms';
  };

  const placeholders = {
    en: "Describe your symptoms... (e.g., 'I have fever and headache')",
    sw: "Eleza dalili zako... (mfano: 'Nina homa na maumivu ya kichwa')",
    sheng: "Eleza symptoms zako... (kama: 'Nina joto na kichwa kinaumwa')"
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-blue-100 rounded-lg">
          <MessageSquare className="h-6 w-6 text-blue-600" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-900">AI Symptom Checker</h2>
          <p className="text-sm text-gray-600">Describe your symptoms in English, Kiswahili, or Sheng</p>
        </div>
      </div>

      {/* Language selector */}
      <div className="mb-4">
        <div className="flex gap-2">
          {[
            { code: 'en', name: 'English' },
            { code: 'sw', name: 'Kiswahili' },
            { code: 'sheng', name: 'Sheng' }
          ].map(lang => (
            <button
              key={lang.code}
              onClick={() => setLanguage(lang.code)}
              className={`px-3 py-1 text-sm rounded-full transition-colors ${
                language === lang.code
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {lang.name}
            </button>
          ))}
        </div>
      </div>

      {/* Input area */}
      <div className="mb-6">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={placeholders[language as keyof typeof placeholders]}
          className="w-full h-32 p-4 border border-gray-200 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <button
          onClick={handleAnalyze}
          disabled={!input.trim() || loading}
          className="mt-3 w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-3 px-4 rounded-lg font-medium transition-colors"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
              Analyzing symptoms...
            </span>
          ) : (
            'Analyze Symptoms'
          )}
        </button>
      </div>

      {/* Results */}
      {results && (
        <div className="space-y-6">
          {/* Urgency Level */}
          <div className={`p-4 rounded-lg border ${getUrgencyColor(results.urgencyLevel)}`}>
            <div className="flex items-center gap-2">
              {results.shouldSeekImmediate ? (
                <AlertTriangle className="h-5 w-5" />
              ) : (
                <CheckCircle className="h-5 w-5" />
              )}
              <span className="font-medium">{getUrgencyText(results.urgencyLevel)}</span>
            </div>
          </div>

          {/* Possible Conditions */}
          {results.possibleConditions.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Possible Conditions</h3>
              <div className="space-y-3">
                {results.possibleConditions.map((condition) => (
                  <div key={condition.id} className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-medium text-gray-900 mb-2">{condition.name}</h4>
                    <p className="text-gray-600 text-sm mb-3">{condition.description}</p>
                    <div className="space-y-2">
                      <h5 className="text-sm font-medium text-gray-700">Recommendations:</h5>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {condition.recommendations.map((rec, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="text-blue-600 mt-1">•</span>
                            <span>{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* General Recommendations */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">General Recommendations</h3>
            <div className="bg-gray-50 p-4 rounded-lg">
              <ul className="space-y-2">
                {results.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="text-green-600 mt-1">✓</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Medical Disclaimer */}
          <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
            <div className="flex items-start gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div className="text-sm text-yellow-800">
                <strong>Important Disclaimer:</strong> This is not a medical diagnosis. Please consult a qualified healthcare professional for proper medical advice, diagnosis, and treatment.
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg font-medium transition-colors">
              <Phone className="h-4 w-4" />
              Book Tele-Consult
            </button>
            <button className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium transition-colors">
              <MapPin className="h-4 w-4" />
              Find Nearby Clinics
            </button>
          </div>
        </div>
      )}
    </div>
  );
};