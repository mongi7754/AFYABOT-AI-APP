import { Condition } from '../types';

export const conditions: Condition[] = [
  {
    id: 'malaria',
    name: 'Malaria',
    description: 'A mosquito-borne infectious disease common in tropical regions',
    symptoms: ['fever', 'headache', 'nausea', 'fatigue'],
    severity: 'high',
    recommendations: [
      'Seek immediate medical attention',
      'Stay hydrated with clean water',
      'Rest in a cool environment',
      'Take prescribed antimalarial medication',
      'Use mosquito nets to prevent further infection'
    ],
    urgencyLevel: 4,
    commonInKenya: true
  },
  {
    id: 'flu',
    name: 'Influenza (Flu)',
    description: 'A viral respiratory infection',
    symptoms: ['fever', 'cough', 'headache', 'fatigue'],
    severity: 'medium',
    recommendations: [
      'Rest and drink plenty of fluids',
      'Consider over-the-counter pain relievers',
      'Stay home to avoid spreading infection',
      'Gargle with salt water for sore throat',
      'Seek medical care if symptoms worsen'
    ],
    urgencyLevel: 2,
    commonInKenya: true
  },
  {
    id: 'typhoid',
    name: 'Typhoid Fever',
    description: 'A bacterial infection spread through contaminated food or water',
    symptoms: ['fever', 'headache', 'nausea', 'diarrhea', 'fatigue'],
    severity: 'high',
    recommendations: [
      'Seek immediate medical attention for antibiotic treatment',
      'Drink plenty of clean, boiled water',
      'Maintain strict hygiene practices',
      'Avoid solid foods until fever subsides',
      'Complete the full course of prescribed antibiotics'
    ],
    urgencyLevel: 4,
    commonInKenya: true
  },
  {
    id: 'gastroenteritis',
    name: 'Gastroenteritis',
    description: 'Inflammation of stomach and intestines, often called stomach flu',
    symptoms: ['nausea', 'diarrhea', 'fatigue'],
    severity: 'medium',
    recommendations: [
      'Stay hydrated with oral rehydration solution (ORS)',
      'Eat bland foods like rice, bananas, and toast',
      'Avoid dairy and fatty foods',
      'Rest until symptoms improve',
      'Seek medical care if severe dehydration occurs'
    ],
    urgencyLevel: 2,
    commonInKenya: true
  },
  {
    id: 'heart_attack',
    name: 'Heart Attack',
    description: 'Serious medical emergency requiring immediate attention',
    symptoms: ['chest_pain', 'difficulty_breathing', 'nausea'],
    severity: 'emergency',
    recommendations: [
      'CALL EMERGENCY SERVICES IMMEDIATELY (999 in Kenya)',
      'Chew an aspirin if available and not allergic',
      'Sit upright and try to stay calm',
      'Loosen tight clothing',
      'Do NOT drive yourself to hospital'
    ],
    urgencyLevel: 5,
    commonInKenya: true
  }
];