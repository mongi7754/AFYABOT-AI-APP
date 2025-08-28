import { symptoms } from '../data/symptoms';
import { conditions } from '../data/conditions';
import { healthFacilities } from '../data/facilities';
import { SymptomCheckResult, Condition } from '../types';

export class SymptomChecker {
  private normalizeText(text: string): string {
    return text.toLowerCase().trim().replace(/[^\w\s]/g, '');
  }

  private findMatchingSymptoms(input: string): string[] {
    const normalizedInput = this.normalizeText(input);
    const words = normalizedInput.split(' ');
    const matchedSymptoms: string[] = [];

    symptoms.forEach(symptom => {
      // Check direct matches
      const allTerms = [
        symptom.translations.en.toLowerCase(),
        symptom.translations.sw.toLowerCase(),
        symptom.translations.sheng.toLowerCase(),
        ...symptom.keywords.map(k => k.toLowerCase())
      ];

      const hasMatch = allTerms.some(term => 
        normalizedInput.includes(term.toLowerCase()) ||
        words.some(word => term.includes(word) || word.includes(term))
      );

      if (hasMatch) {
        matchedSymptoms.push(symptom.id);
      }
    });

    return [...new Set(matchedSymptoms)];
  }

  private calculateConditionMatch(condition: Condition, userSymptoms: string[]): number {
    const matchingSymptoms = condition.symptoms.filter(s => userSymptoms.includes(s));
    return matchingSymptoms.length / condition.symptoms.length;
  }

  private generateRecommendations(possibleConditions: Condition[]): string[] {
    const baseRecommendations = [
      "This is not a medical diagnosis. Please consult a healthcare professional.",
      "Monitor your symptoms and seek medical attention if they worsen.",
      "Stay hydrated by drinking clean water regularly.",
      "Get adequate rest to help your body recover."
    ];

    if (possibleConditions.some(c => c.urgencyLevel >= 4)) {
      return [
        "SEEK IMMEDIATE MEDICAL ATTENTION - Your symptoms suggest a serious condition.",
        ...baseRecommendations
      ];
    }

    if (possibleConditions.some(c => c.commonInKenya)) {
      baseRecommendations.push("Be aware that some conditions are more common in Kenya due to climate and environmental factors.");
    }

    return baseRecommendations;
  }

  public analyzeSymptoms(input: string, userLocation?: string): SymptomCheckResult {
    const matchedSymptoms = this.findMatchingSymptoms(input);
    
    if (matchedSymptoms.length === 0) {
      return {
        possibleConditions: [],
        urgencyLevel: 1,
        recommendations: [
          "I couldn't identify specific symptoms from your input.",
          "Please describe your symptoms more clearly or consult a healthcare professional.",
          "You can use terms in English, Kiswahili, or Sheng."
        ],
        shouldSeekImmediate: false,
        nearbyFacilities: healthFacilities.slice(0, 3)
      };
    }

    // Find matching conditions
    const conditionMatches = conditions
      .map(condition => ({
        condition,
        matchScore: this.calculateConditionMatch(condition, matchedSymptoms)
      }))
      .filter(match => match.matchScore > 0)
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 3)
      .map(match => match.condition);

    const highestUrgency = Math.max(...conditionMatches.map(c => c.urgencyLevel), 1);
    const shouldSeekImmediate = highestUrgency >= 4;

    // Filter facilities based on urgency
    let relevantFacilities = healthFacilities;
    if (shouldSeekImmediate) {
      relevantFacilities = healthFacilities.filter(f => f.emergency);
    }

    return {
      possibleConditions: conditionMatches,
      urgencyLevel: highestUrgency,
      recommendations: this.generateRecommendations(conditionMatches),
      shouldSeekImmediate,
      nearbyFacilities: relevantFacilities.slice(0, 5)
    };
  }
}