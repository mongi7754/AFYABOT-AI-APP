import { Symptom } from '../types';

export const symptoms: Symptom[] = [
  {
    id: 'fever',
    name: 'Fever',
    severity: 'medium',
    keywords: ['hot', 'temperature', 'burning', 'heat'],
    translations: {
      en: 'Fever',
      sw: 'Homa',
      sheng: 'Joto'
    }
  },
  {
    id: 'headache',
    name: 'Headache',
    severity: 'low',
    keywords: ['head pain', 'migraine', 'head hurt'],
    translations: {
      en: 'Headache',
      sw: 'Maumivu ya kichwa',
      sheng: 'Kichwa kinaumwa'
    }
  },
  {
    id: 'cough',
    name: 'Cough',
    severity: 'low',
    keywords: ['coughing', 'throat', 'chest'],
    translations: {
      en: 'Cough',
      sw: 'Kikohozi',
      sheng: 'Koho'
    }
  },
  {
    id: 'nausea',
    name: 'Nausea',
    severity: 'medium',
    keywords: ['sick', 'vomit', 'throw up', 'dizzy'],
    translations: {
      en: 'Nausea',
      sw: 'Kichefuchefu',
      sheng: 'Kutapika'
    }
  },
  {
    id: 'diarrhea',
    name: 'Diarrhea',
    severity: 'medium',
    keywords: ['loose stool', 'stomach', 'running stomach'],
    translations: {
      en: 'Diarrhea',
      sw: 'Kuhara',
      sheng: 'Tumbo kuenda'
    }
  },
  {
    id: 'chest_pain',
    name: 'Chest Pain',
    severity: 'high',
    keywords: ['chest hurt', 'heart pain', 'breathing'],
    translations: {
      en: 'Chest Pain',
      sw: 'Maumivu ya kifua',
      sheng: 'Kifua kinaumwa'
    }
  },
  {
    id: 'difficulty_breathing',
    name: 'Difficulty Breathing',
    severity: 'emergency',
    keywords: ['breath', 'air', 'suffocate', 'oxygen'],
    translations: {
      en: 'Difficulty Breathing',
      sw: 'Ugumu wa kupumua',
      sheng: 'Kupumua shida'
    }
  },
  {
    id: 'fatigue',
    name: 'Fatigue',
    severity: 'low',
    keywords: ['tired', 'weak', 'energy', 'exhausted'],
    translations: {
      en: 'Fatigue',
      sw: 'Uchovu',
      sheng: 'Kuchoka'
    }
  }
];