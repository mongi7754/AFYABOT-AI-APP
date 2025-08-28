import React, { useState } from 'react';
import { MapPin, Clock, Phone, Star, Navigation, DollarSign } from 'lucide-react';
import { healthFacilities } from '../data/facilities';
import { HealthFacility } from '../types';

interface FacilityLocatorProps {
  prioritizeEmergency?: boolean;
}

export const FacilityLocator: React.FC<FacilityLocatorProps> = ({ prioritizeEmergency = false }) => {
  const [selectedType, setSelectedType] = useState<'all' | 'hospital' | 'clinic' | 'pharmacy'>('all');
  const [selectedCounty, setSelectedCounty] = useState<string>('all');

  const counties = Array.from(new Set(healthFacilities.map(f => f.location.county)));
  
  const filteredFacilities = healthFacilities
    .filter(facility => {
      if (selectedType !== 'all' && facility.type !== selectedType) return false;
      if (selectedCounty !== 'all' && facility.location.county !== selectedCounty) return false;
      return true;
    })
    .sort((a, b) => {
      if (prioritizeEmergency) {
        if (a.emergency && !b.emergency) return -1;
        if (!a.emergency && b.emergency) return 1;
      }
      return b.rating - a.rating;
    });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'hospital': return '🏥';
      case 'clinic': return '🩺';
      case 'pharmacy': return '💊';
      case 'laboratory': return '🔬';
      default: return '🏥';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'hospital': return 'bg-red-100 text-red-800';
      case 'clinic': return 'bg-blue-100 text-blue-800';
      case 'pharmacy': return 'bg-green-100 text-green-800';
      case 'laboratory': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatFee = (facility: HealthFacility) => {
    return `${facility.consultationFee.currency} ${facility.consultationFee.min}-${facility.consultationFee.max}`;
  };

  const handleBookAppointment = (facility: HealthFacility) => {
    const message = `Hi, I would like to book an appointment at ${facility.name}. My location: ${facility.location.town}`;
    const whatsappUrl = `https://wa.me/${facility.contactInfo.phone.replace(/[^\d]/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-green-100 rounded-lg">
          <MapPin className="h-6 w-6 text-green-600" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Health Facility Locator</h2>
          <p className="text-sm text-gray-600">Find nearby hospitals, clinics, and pharmacies</p>
        </div>
      </div>

      {prioritizeEmergency && (
        <div className="bg-red-50 border border-red-200 p-4 rounded-lg mb-6">
          <div className="flex items-center gap-2 text-red-800">
            <div className="animate-pulse">🚨</div>
            <span className="font-medium">Emergency facilities prioritized</span>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Facility Type</label>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value as any)}
            className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Types</option>
            <option value="hospital">Hospitals</option>
            <option value="clinic">Clinics</option>
            <option value="pharmacy">Pharmacies</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">County</label>
          <select
            value={selectedCounty}
            onChange={(e) => setSelectedCounty(e.target.value)}
            className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Counties</option>
            {counties.map(county => (
              <option key={county} value={county}>{county}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-4">
        {filteredFacilities.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No facilities found matching your criteria
          </div>
        ) : (
          filteredFacilities.map((facility) => (
            <div key={facility.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{getTypeIcon(facility.type)}</span>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{facility.name}</h3>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(facility.type)}`}>
                        {facility.type.charAt(0).toUpperCase() + facility.type.slice(1)}
                      </span>
                      {facility.emergency && (
                        <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800">
                          Emergency
                        </span>
                      )}
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="text-sm text-gray-600">{facility.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="h-4 w-4" />
                    <span>{facility.location.address}, {facility.location.town}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="h-4 w-4" />
                    <span>{facility.openingHours}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Phone className="h-4 w-4" />
                    <span>{facility.contactInfo.phone}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <DollarSign className="h-4 w-4" />
                    <span>Consultation: {formatFee(facility)}</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    <strong>Services:</strong> {facility.services.slice(0, 3).join(', ')}
                    {facility.services.length > 3 && ` +${facility.services.length - 3} more`}
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => handleBookAppointment(facility)}
                  className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  Book via WhatsApp
                </button>
                <button className="flex items-center gap-2 border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  <Navigation className="h-4 w-4" />
                  Get Directions
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};