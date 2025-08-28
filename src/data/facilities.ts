import { HealthFacility } from '../types';

export const healthFacilities: HealthFacility[] = [
  {
    id: 'knh',
    name: 'Kenyatta National Hospital',
    type: 'hospital',
    location: {
      county: 'Nairobi',
      town: 'Nairobi',
      address: 'Hospital Road, Upper Hill',
      coordinates: { lat: -1.3018, lng: 36.8071 }
    },
    services: ['Emergency Care', 'Surgery', 'Cardiology', 'Oncology', 'Pediatrics'],
    openingHours: '24/7',
    consultationFee: { min: 500, max: 2000, currency: 'KES' },
    contactInfo: { phone: '+254-20-2726300' },
    rating: 4.2,
    emergency: true
  },
  {
    id: 'nh',
    name: 'Nairobi Hospital',
    type: 'hospital',
    location: {
      county: 'Nairobi',
      town: 'Nairobi',
      address: 'Argwings Kodhek Road',
      coordinates: { lat: -1.3089, lng: 36.7897 }
    },
    services: ['General Medicine', 'Surgery', 'Maternity', 'Laboratory'],
    openingHours: '24/7',
    consultationFee: { min: 1500, max: 5000, currency: 'KES' },
    contactInfo: { phone: '+254-20-2845000', email: 'info@nairobihospital.org' },
    rating: 4.5,
    emergency: true
  },
  {
    id: 'mgh',
    name: 'Moi Teaching and Referral Hospital',
    type: 'hospital',
    location: {
      county: 'Uasin Gishu',
      town: 'Eldoret',
      address: 'Nandi Road',
      coordinates: { lat: 0.5167, lng: 35.2833 }
    },
    services: ['General Medicine', 'Teaching', 'Research', 'Surgery'],
    openingHours: '24/7',
    consultationFee: { min: 300, max: 1500, currency: 'KES' },
    contactInfo: { phone: '+254-53-2033471' },
    rating: 4.0,
    emergency: true
  },
  {
    id: 'family_clinic',
    name: 'Family Care Clinic',
    type: 'clinic',
    location: {
      county: 'Nairobi',
      town: 'Nairobi',
      address: 'Kenyatta Avenue',
      coordinates: { lat: -1.2845, lng: 36.8239 }
    },
    services: ['General Practice', 'Vaccination', 'Health Checkups'],
    openingHours: 'Mon-Fri: 8AM-6PM, Sat: 8AM-2PM',
    consultationFee: { min: 800, max: 1500, currency: 'KES' },
    contactInfo: { phone: '+254-20-2123456' },
    rating: 4.3,
    emergency: false
  },
  {
    id: 'wellness_pharmacy',
    name: 'Wellness Pharmacy',
    type: 'pharmacy',
    location: {
      county: 'Nairobi',
      town: 'Nairobi',
      address: 'Tom Mboya Street',
      coordinates: { lat: -1.2833, lng: 36.8167 }
    },
    services: ['Prescription Drugs', 'Over-the-Counter', 'Health Consultation'],
    openingHours: 'Mon-Sun: 7AM-10PM',
    consultationFee: { min: 200, max: 500, currency: 'KES' },
    contactInfo: { phone: '+254-20-2234567' },
    rating: 4.1,
    emergency: false
  }
];