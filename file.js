import React, { useState, useEffect } from 'react';
import { AlertCircle, Ambulance, MapPin, Clock, Users, Activity, Shield, Navigation, Phone, CheckCircle, AlertTriangle } from 'lucide-react';

const JanSevaPortal = () => {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [accidents, setAccidents] = useState([]);
  const [stats, setStats] = useState({
    totalReports: 0,
    activeEmergencies: 0,
    resolved: 0,
    avgResponseTime: '0 min'
  });

  // Load data on mount
  useEffect(() => {
    loadAccidents();
    loadStats();
  }, []);

  const loadAccidents = async () => {
    try {
      const result = await window.storage.get('janseva-accidents');
      if (result) {
        setAccidents(JSON.parse(result.value));
      }
    } catch (error) {
      console.log('No previous accidents found');
    }
  };

  const loadStats = async () => {
    try {
      const result = await window.storage.get('janseva-stats');
      if (result) {
        setStats(JSON.parse(result.value));
      }
    } catch (error) {
      console.log('No previous stats found');
    }
  };

  const saveAccidents = async (newAccidents) => {
    try {
      await window.storage.set('janseva-accidents', JSON.stringify(newAccidents));
      setAccidents(newAccidents);
    } catch (error) {
      console.error('Error saving accidents:', error);
    }
  };

  const saveStats = async (newStats) => {
    try {
      await window.storage.set('janseva-stats', JSON.stringify(newStats));
      setStats(newStats);
    } catch (error) {
      console.error('Error saving stats:', error);
    }
  };

  // Login Component
  const LoginScreen = () => {
    const [credentials, setCredentials] = useState({ username: '', password: '', role: 'hospital' });

    const handleLogin = () => {
      if (credentials.username && credentials.password) {
        setUser({ name: credentials.username, role: credentials.role });
        
        // Initialize demo data
        if (accidents.length === 0) {
          const demoAccidents = [
            {
              id: 'ACC001',
              location: 'MG Road, Near City Mall',
              coordinates: { lat: 19.0760, lng: 72.8777 },
              reportedBy: 'Citizen #2451',
              severity: 'critical',
              status: 'ambulance-dispatched',
              time: new Date(Date.now() - 900000).toISOString(),
              image: '🚗💥',
              description: 'Two vehicle collision, multiple injuries',
              ambulanceId: 'AMB-101',
              estimatedArrival: '5 min'
            },
            {
              id: 'ACC002',
              location: 'Highway 24, KM 15',
              coordinates: { lat: 19.1136, lng: 72.8697 },
              reportedBy: 'Citizen #3892',
              severity: 'moderate',
              status: 'reported',
              time: new Date(Date.now() - 300000).toISOString(),
              image: '🏍',
              description: 'Single vehicle accident, rider injured',
              ambulanceId: null,
              estimatedArrival: null
            },
            {
              id: 'ACC003',
              location: 'Station Road, Junction 5',
              coordinates: { lat: 19.0896, lng: 72.8656 },
              reportedBy: 'Citizen #1267',
              severity: 'minor',
              status: 'resolved',
              time: new Date(Date.now() - 3600000).toISOString(),
              image: '🚙',
              description: 'Minor collision, no serious injuries',
              ambulanceId: 'AMB-203',
              estimatedArrival: 'Arrived'
            }
          ];
          saveAccidents(demoAccidents);
          
          const demoStats = {
            totalReports: 247,
            activeEmergencies: 2,
            resolved: 245,
            avgResponseTime: '8.3 min'
          };
          saveStats(demoStats);
        }
      }
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-red-600 via-orange-500 to-yellow-500 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
          <div className="text-center mb-8">
            <div className="inline-block p-4 bg-red-100 rounded-full mb-4">
              <Ambulance className="w-12 h-12 text-red-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">JanSeva Portal</h1>
            <p className="text-gray-600">Emergency Response System</p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">User Role</label>
              <select
                value={credentials.role}
                onChange={(e) => setCredentials({ ...credentials, role: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                <option value="hospital">Hospital Staff</option>
                <option value="ambulance">Ambulance Driver</option>
                <option value="police">Police Officer</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
              <input
                type="text"
                value={credentials.username}
                onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="Enter username"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="Enter password"
              />
            </div>

            <button
              onClick={handleLogin}
              className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
            >
              Login to Portal
            </button>
          </div>

          <div className="mt-6 text-center text-sm text-gray-600">
            <p>Demo Credentials: Any username/password</p>
          </div>
        </div>
      </div>
    );
  };

  // Dashboard Component
  const Dashboard = () => {
    const activeAccidents = accidents.filter(a => a.status !== 'resolved');
    const criticalAccidents = accidents.filter(a => a.severity === 'critical' && a.status !== 'resolved');

    return (
      <div className="space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Reports</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalReports}</p>
              </div>
              <Activity className="w-10 h-10 text-blue-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Emergencies</p>
                <p className="text-3xl font-bold text-red-600">{stats.activeEmergencies}</p>
              </div>
              <AlertCircle className="w-10 h-10 text-red-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Resolved Cases</p>
                <p className="text-3xl font-bold text-green-600">{stats.resolved}</p>
              </div>
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg Response Time</p>
                <p className="text-3xl font-bold text-orange-600">{stats.avgResponseTime}</p>
              </div>
              <Clock className="w-10 h-10 text-orange-500" />
            </div>
          </div>
        </div>

        {/* Critical Alerts */}
        {criticalAccidents.length > 0 && (
          <div className="bg-red-50 border-l-4 border-red-600 p-4 rounded-lg">
            <div className="flex items-center">
              <AlertTriangle className="w-6 h-6 text-red-600 mr-3" />
              <div>
                <h3 className="font-semibold text-red-900">Critical Emergency Alert</h3>
                <p className="text-sm text-red-700">{criticalAccidents.length} critical accident(s) require immediate attention</p>
              </div>
            </div>
          </div>
        )}

        {/* Live Accident Feed */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 flex items-center">
              <Activity className="w-6 h-6 mr-2 text-red-600" />
              Live Accident Reports
            </h2>
          </div>
          <div className="divide-y divide-gray-200">
            {activeAccidents.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                <CheckCircle className="w-12 h-12 mx-auto mb-3 text-green-500" />
                <p>No active emergencies at the moment</p>
              </div>
            ) : (
              activeAccidents.map((accident) => (
                <AccidentCard key={accident.id} accident={accident} onUpdate={handleAccidentUpdate} role={user.role} />
              ))
            )}
          </div>
        </div>
      </div>
    );
  };

  // Accident Card Component
  const AccidentCard = ({ accident, onUpdate, role }) => {
    const getSeverityColor = (severity) => {
      switch (severity) {
        case 'critical': return 'bg-red-100 text-red-800 border-red-300';
        case 'moderate': return 'bg-orange-100 text-orange-800 border-orange-300';
        case 'minor': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
        default: return 'bg-gray-100 text-gray-800 border-gray-300';
      }
    };

    const getStatusColor = (status) => {
      switch (status) {
        case 'reported': return 'bg-blue-100 text-blue-800';
        case 'ambulance-dispatched': return 'bg-purple-100 text-purple-800';
        case 'arrived': return 'bg-green-100 text-green-800';
        case 'resolved': return 'bg-gray-100 text-gray-800';
        default: return 'bg-gray-100 text-gray-800';
      }
    };

    const timeAgo = (timestamp) => {
      const minutes = Math.floor((Date.now() - new Date(timestamp)) / 60000);
      if (minutes < 1) return 'Just now';
      if (minutes < 60) return ${minutes} min ago;
      return ${Math.floor(minutes / 60)} hr ago;
    };

    return (
      <div className="p-6 hover:bg-gray-50 transition-colors">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">{accident.image}</span>
              <div>
                <h3 className="font-semibold text-lg text-gray-900">{accident.id}</h3>
                <p className="text-sm text-gray-600">{timeAgo(accident.time)}</p>
              </div>
            </div>
            
            <div className="space-y-2 mt-3">
              <div className="flex items-center text-gray-700">
                <MapPin className="w-4 h-4 mr-2 text-red-500" />
                <span className="text-sm">{accident.location}</span>
              </div>
              
              <div className="flex items-center text-gray-700">
                <Users className="w-4 h-4 mr-2 text-blue-500" />
                <span className="text-sm">Reported by: {accident.reportedBy}</span>
              </div>
              
              <p className="text-sm text-gray-700 mt-2">{accident.description}</p>
            </div>
          </div>

          <div className="flex flex-col items-end gap-2 ml-4">
            <span className={px-3 py-1 rounded-full text-xs font-semibold border ${getSeverityColor(accident.severity)}}>
              {accident.severity.toUpperCase()}
            </span>
            <span className={px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(accident.status)}}>
              {accident.status.replace('-', ' ').toUpperCase()}
            </span>
          </div>
        </div>

        {accident.ambulanceId && (
          <div className="bg-purple-50 rounded-lg p-3 mb-3 flex items-center justify-between">
            <div className="flex items-center">
              <Ambulance className="w-5 h-5 text-purple-600 mr-2" />
              <span className="text-sm font-medium text-purple-900">{accident.ambulanceId}</span>
            </div>
            <span className="text-sm text-purple-700">ETA: {accident.estimatedArrival}</span>
          </div>
        )}

        <div className="flex gap-2 mt-4">
          {role === 'hospital' && accident.status === 'reported' && (
            <button
              onClick={() => onUpdate(accident.id, 'ambulance-dispatched')}
              className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-700 transition-colors flex items-center justify-center"
            >
              <Ambulance className="w-4 h-4 mr-2" />
              Dispatch Ambulance
            </button>
          )}
          
          {role === 'ambulance' && accident.status === 'ambulance-dispatched' && (
            <button
              onClick={() => onUpdate(accident.id, 'arrived')}
              className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-700 transition-colors flex items-center justify-center"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Mark as Arrived
            </button>
          )}

          <button className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center">
            <MapPin className="w-4 h-4 mr-2" />
            View on Map
          </button>
          
          {role === 'police' && (
            <button className="flex-1 bg-gray-700 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center">
              <Shield className="w-4 h-4 mr-2" />
              Police Action
            </button>
          )}
        </div>
      </div>
    );
  };

  const handleAccidentUpdate = async (accidentId, newStatus) => {
    const updatedAccidents = accidents.map(acc => {
      if (acc.id === accidentId) {
        const updated = { ...acc, status: newStatus };
        if (newStatus === 'ambulance-dispatched') {
          updated.ambulanceId = AMB-${Math.floor(Math.random() * 900) + 100};
          updated.estimatedArrival = ${Math.floor(Math.random() * 10) + 3} min;
        }
        return updated;
      }
      return acc;
    });
    
    await saveAccidents(updatedAccidents);
    
    // Update stats
    const newStats = {
      ...stats,
      activeEmergencies: updatedAccidents.filter(a => a.status !== 'resolved').length
    };
    await saveStats(newStats);
  };

  // Map View Component
  const MapView = () => {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
          <MapPin className="w-6 h-6 mr-2 text-red-600" />
          Accident Location Map
        </h2>
        <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-lg h-96 flex items-center justify-center border-2 border-dashed border-gray-300">
          <div className="text-center">
            <Navigation className="w-16 h-16 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600 font-medium">Interactive Map Integration</p>
            <p className="text-sm text-gray-500 mt-2">GPS tracking and route guidance</p>
            <div className="mt-4 space-y-2">
              {accidents.filter(a => a.status !== 'resolved').map(acc => (
                <div key={acc.id} className="bg-white px-4 py-2 rounded-lg shadow-sm">
                  <p className="text-sm font-semibold text-gray-900">{acc.id} - {acc.location}</p>
                  <p className="text-xs text-gray-600">Lat: {acc.coordinates.lat}, Lng: {acc.coordinates.lng}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Analytics Component
  const Analytics = () => {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Accident Hotspot Analysis</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-3">High-Risk Zones</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700">MG Road Junction</span>
                  <span className="text-sm font-semibold text-red-600">45 incidents</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700">Highway 24, KM 10-20</span>
                  <span className="text-sm font-semibold text-orange-600">32 incidents</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700">Station Road</span>
                  <span className="text-sm font-semibold text-yellow-600">28 incidents</span>
                </div>
              </div>
            </div>
            
            <div className="border rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-3">Response Time Trends</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700">This Week</span>
                  <span className="text-sm font-semibold text-green-600">7.2 min avg</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700">Last Week</span>
                  <span className="text-sm font-semibold text-blue-600">8.9 min avg</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700">Improvement</span>
                  <span className="text-sm font-semibold text-green-600">↓ 19%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Impact Metrics</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <p className="text-3xl font-bold text-green-600">87%</p>
              <p className="text-sm text-gray-700 mt-2">Faster Response Rate</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="text-3xl font-bold text-blue-600">1,247</p>
              <p className="text-sm text-gray-700 mt-2">Lives Potentially Saved</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <p className="text-3xl font-bold text-purple-600">5,892</p>
              <p className="text-sm text-gray-700 mt-2">Community Responders</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (!user) {
    return <LoginScreen />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-red-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Ambulance className="w-8 h-8" />
              <div>
                <h1 className="text-2xl font-bold">JanSeva Portal</h1>
                <p className="text-sm text-red-100">Emergency Response System</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="font-semibold">{user.name}</p>
                <p className="text-xs text-red-100">{user.role.toUpperCase()}</p>
              </div>
              <button
                onClick={() => setUser(null)}
                className="bg-red-700 hover:bg-red-800 px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'dashboard'
                  ? 'border-red-600 text-red-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('map')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'map'
                  ? 'border-red-600 text-red-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Map View
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'analytics'
                  ? 'border-red-600 text-red-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Analytics
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'map' && <MapView />}
        {activeTab === 'analytics' && <Analytics />}
      </main>
    </div>
  );
};

export default JanSevaPortal;