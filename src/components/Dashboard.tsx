import React from 'react';
import { BarChart3, Users, AlertTriangle, TrendingUp, MapPin, Calendar } from 'lucide-react';
import { conditions } from '../data/conditions';
import { healthFacilities } from '../data/facilities';

export const Dashboard: React.FC = () => {
  // Mock analytics data - in a real app, this would come from a backend
  const analytics = {
    totalConsultations: 1247,
    emergencyCases: 23,
    commonConditions: [
      { name: 'Malaria', cases: 89, trend: '+12%' },
      { name: 'Flu', cases: 67, trend: '+5%' },
      { name: 'Gastroenteritis', cases: 45, trend: '-3%' },
      { name: 'Typhoid', cases: 34, trend: '+8%' }
    ],
    facilityUtilization: [
      { name: 'Kenyatta National Hospital', utilization: 85 },
      { name: 'Nairobi Hospital', utilization: 72 },
      { name: 'Moi Teaching Hospital', utilization: 68 }
    ],
    regionData: [
      { county: 'Nairobi', cases: 456, facilities: 45 },
      { county: 'Mombasa', cases: 234, facilities: 23 },
      { county: 'Uasin Gishu', cases: 189, facilities: 18 },
      { county: 'Kiambu', cases: 167, facilities: 21 }
    ]
  };

  const StatCard: React.FC<{ title: string; value: string; change: string; icon: React.ReactNode; color: string }> = 
    ({ title, value, change, icon, color }) => (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          <p className={`text-sm ${color} mt-1`}>{change} from last month</p>
        </div>
        <div className={`p-3 rounded-full ${color === 'text-green-600' ? 'bg-green-100' : color === 'text-red-600' ? 'bg-red-100' : 'bg-blue-100'}`}>
          {icon}
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 bg-blue-100 rounded-lg">
          <BarChart3 className="h-6 w-6 text-blue-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">AfyaBot Analytics Dashboard</h1>
          <p className="text-gray-600">Health trends and facility insights for Kenya</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Consultations"
          value="1,247"
          change="+18%"
          icon={<Users className="h-6 w-6 text-blue-600" />}
          color="text-green-600"
        />
        <StatCard
          title="Emergency Cases"
          value="23"
          change="+5%"
          icon={<AlertTriangle className="h-6 w-6 text-red-600" />}
          color="text-red-600"
        />
        <StatCard
          title="Active Facilities"
          value="127"
          change="+3%"
          icon={<MapPin className="h-6 w-6 text-green-600" />}
          color="text-green-600"
        />
        <StatCard
          title="Avg Response Time"
          value="2.3 min"
          change="-12%"
          icon={<TrendingUp className="h-6 w-6 text-blue-600" />}
          color="text-green-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Common Conditions */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Most Common Conditions</h3>
          <div className="space-y-4">
            {analytics.commonConditions.map((condition, index) => (
              <div key={condition.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-bold text-gray-400">#{index + 1}</span>
                  <div>
                    <p className="font-medium text-gray-900">{condition.name}</p>
                    <p className="text-sm text-gray-600">{condition.cases} cases</p>
                  </div>
                </div>
                <span className={`text-sm font-medium ${condition.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                  {condition.trend}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Facility Utilization */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Facility Utilization</h3>
          <div className="space-y-4">
            {analytics.facilityUtilization.map((facility) => (
              <div key={facility.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">{facility.name}</span>
                  <span className="text-sm text-gray-600">{facility.utilization}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${
                      facility.utilization > 80 ? 'bg-red-500' : 
                      facility.utilization > 60 ? 'bg-yellow-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${facility.utilization}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Regional Data */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Regional Health Data</h3>
          <div className="space-y-3">
            {analytics.regionData.map((region) => (
              <div key={region.county} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{region.county}</p>
                  <p className="text-sm text-gray-600">{region.facilities} facilities</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-blue-600">{region.cases}</p>
                  <p className="text-xs text-gray-500">cases</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center gap-3 p-3 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Calendar className="h-5 w-5 text-blue-600" />
              <div>
                <p className="font-medium text-gray-900">Schedule Facility Inspection</p>
                <p className="text-sm text-gray-600">Plan visits to health facilities</p>
              </div>
            </button>
            <button className="w-full flex items-center gap-3 p-3 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <AlertTriangle className="h-5 w-5 text-orange-600" />
              <div>
                <p className="font-medium text-gray-900">Review Emergency Cases</p>
                <p className="text-sm text-gray-600">Check high-priority consultations</p>
              </div>
            </button>
            <button className="w-full flex items-center gap-3 p-3 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <BarChart3 className="h-5 w-5 text-green-600" />
              <div>
                <p className="font-medium text-gray-900">Generate Report</p>
                <p className="text-sm text-gray-600">Export analytics data</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};