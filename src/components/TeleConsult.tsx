import React, { useState } from 'react';
import { Video, Phone, MessageSquare, Calendar, Clock, DollarSign, Star } from 'lucide-react';

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  experience: string;
  fee: number;
  availability: string;
  image: string;
  languages: string[];
}

export const TeleConsult: React.FC = () => {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [bookingStep, setBookingStep] = useState<'browse' | 'book' | 'confirm'>('browse');

  const doctors: Doctor[] = [
    {
      id: '1',
      name: 'Dr. Grace Wanjiku',
      specialty: 'General Medicine',
      rating: 4.8,
      experience: '8 years',
      fee: 1500,
      availability: 'Available today',
      image: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=150',
      languages: ['English', 'Kiswahili']
    },
    {
      id: '2',
      name: 'Dr. James Mutua',
      specialty: 'Internal Medicine',
      rating: 4.9,
      experience: '12 years',
      fee: 2000,
      availability: 'Available tomorrow',
      image: 'https://images.pexels.com/photos/612608/pexels-photo-612608.jpeg?auto=compress&cs=tinysrgb&w=150',
      languages: ['English', 'Kiswahili', 'Kikuyu']
    },
    {
      id: '3',
      name: 'Dr. Fatuma Ali',
      specialty: 'Pediatrics',
      rating: 4.7,
      experience: '10 years',
      fee: 1800,
      availability: 'Available in 2 hours',
      image: 'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg?auto=compress&cs=tinysrgb&w=150',
      languages: ['English', 'Kiswahili', 'Arabic']
    }
  ];

  const handleBooking = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setBookingStep('book');
  };

  const handleBookingSubmit = () => {
    setBookingStep('confirm');
    // In a real app, this would send the booking data to a backend
  };

  const handleWhatsAppConsult = (doctor: Doctor) => {
    const message = `Hi Dr. ${doctor.name.split(' ')[1]}, I would like to schedule a consultation regarding my health symptoms. My preferred consultation method is WhatsApp.`;
    const whatsappUrl = `https://wa.me/254700000000?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  if (bookingStep === 'confirm' && selectedDoctor) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6 max-w-2xl mx-auto">
        <div className="text-center mb-6">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Consultation Booked!</h2>
          <p className="text-gray-600">Your consultation with {selectedDoctor.name} has been scheduled.</p>
        </div>

        <div className="bg-gray-50 rounded-lg p-6 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">Consultation Details</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Doctor:</span>
              <span className="font-medium">{selectedDoctor.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Date & Time:</span>
              <span className="font-medium">Today, 2:00 PM</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Consultation Fee:</span>
              <span className="font-medium">KES {selectedDoctor.fee}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Method:</span>
              <span className="font-medium">Video Call</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => handleWhatsAppConsult(selectedDoctor)}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
          >
            <MessageSquare className="h-4 w-4" />
            Continue on WhatsApp
          </button>
          <button
            onClick={() => setBookingStep('browse')}
            className="w-full border border-gray-300 hover:bg-gray-50 text-gray-700 py-3 px-4 rounded-lg font-medium transition-colors"
          >
            Book Another Consultation
          </button>
        </div>
      </div>
    );
  }

  if (bookingStep === 'book' && selectedDoctor) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6 max-w-2xl mx-auto">
        <button
          onClick={() => setBookingStep('browse')}
          className="mb-6 text-blue-600 hover:text-blue-700 font-medium"
        >
          ← Back to doctors
        </button>

        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Book Consultation</h2>
          <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
            <img
              src={selectedDoctor.image}
              alt={selectedDoctor.name}
              className="w-16 h-16 rounded-full object-cover"
            />
            <div>
              <h3 className="font-medium text-gray-900">{selectedDoctor.name}</h3>
              <p className="text-gray-600">{selectedDoctor.specialty}</p>
              <p className="text-sm text-gray-500">KES {selectedDoctor.fee} per consultation</p>
            </div>
          </div>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); handleBookingSubmit(); }} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Date & Time</label>
            <div className="grid grid-cols-2 gap-4">
              <input
                type="date"
                required
                className="p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <select
                required
                className="p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select time</option>
                <option value="09:00">9:00 AM</option>
                <option value="10:00">10:00 AM</option>
                <option value="14:00">2:00 PM</option>
                <option value="15:00">3:00 PM</option>
                <option value="16:00">4:00 PM</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Consultation Method</label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                { id: 'video', icon: Video, label: 'Video Call', desc: 'Face-to-face consultation' },
                { id: 'phone', icon: Phone, label: 'Phone Call', desc: 'Voice only consultation' },
                { id: 'whatsapp', icon: MessageSquare, label: 'WhatsApp', desc: 'Text/voice messages' }
              ].map(method => (
                <label key={method.id} className="relative">
                  <input
                    type="radio"
                    name="method"
                    value={method.id}
                    className="sr-only peer"
                    required
                  />
                  <div className="p-4 border border-gray-200 rounded-lg cursor-pointer peer-checked:border-blue-500 peer-checked:bg-blue-50 hover:bg-gray-50 transition-colors">
                    <method.icon className="h-6 w-6 text-blue-600 mb-2" />
                    <p className="font-medium text-gray-900">{method.label}</p>
                    <p className="text-sm text-gray-600">{method.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Symptoms Description</label>
            <textarea
              rows={4}
              placeholder="Please describe your symptoms in detail..."
              className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
            <input
              type="tel"
              placeholder="+254 700 000 000"
              className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium transition-colors"
          >
            Book Consultation (KES {selectedDoctor.fee})
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-purple-100 rounded-lg">
          <Video className="h-6 w-6 text-purple-600" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Tele-Consultation</h2>
          <p className="text-sm text-gray-600">Connect with qualified doctors from anywhere</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {doctors.map((doctor) => (
          <div key={doctor.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <img
                src={doctor.image}
                alt={doctor.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{doctor.name}</h3>
                <p className="text-gray-600 text-sm">{doctor.specialty}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span className="text-sm text-gray-600">{doctor.rating}</span>
                </div>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock className="h-4 w-4" />
                <span>{doctor.experience} experience</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <DollarSign className="h-4 w-4" />
                <span>KES {doctor.fee} per consultation</span>
              </div>
              <div className="text-sm">
                <span className="text-gray-600">Languages: </span>
                <span className="text-gray-900">{doctor.languages.join(', ')}</span>
              </div>
            </div>

            <div className="mb-4">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                doctor.availability.includes('today') || doctor.availability.includes('hours')
                  ? 'bg-green-100 text-green-800'
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {doctor.availability}
              </span>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => handleBooking(doctor)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors"
              >
                Book Consultation
              </button>
              <button
                onClick={() => handleWhatsAppConsult(doctor)}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
              >
                <MessageSquare className="h-4 w-4" />
                Quick WhatsApp
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};