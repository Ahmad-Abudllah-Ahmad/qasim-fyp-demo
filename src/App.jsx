import React, { useState, useEffect } from 'react';
import {
  Bell, Menu, MapPin, Phone, MessageSquare, Activity,
  Home, Car, Plus, Edit, Trash, Navigation, CheckCircle,
  ShieldAlert, Settings, Crosshair, Users, Battery,
  Thermometer, Gauge, ChevronRight, Droplet, Heart, AlertTriangle, Play, Shield, X, Mic, Send
} from 'lucide-react';

export default function App() {
  const [activeMainTab, setActiveMainTab] = useState('user_app');

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-900 flex flex-col">
      {/* Top Prototype Navigation */}
      <nav className="bg-white border-b shadow-sm p-4 flex justify-between items-center z-50">
        <div className="flex items-center space-x-2">
          <ShieldAlert className="text-red-500" size={28} />
          <h1 className="text-xl font-bold text-gray-800">SecureNest Prototype</h1>
        </div>
        <div className="flex space-x-2 bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setActiveMainTab('landing')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${activeMainTab === 'landing' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Landing
          </button>
          <button
            onClick={() => setActiveMainTab('user_app')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${activeMainTab === 'user_app' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            User App
          </button>
          <button
            onClick={() => setActiveMainTab('responder')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${activeMainTab === 'responder' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Responder
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-grow flex justify-center items-center p-6 overflow-x-hidden bg-gray-200">
        {activeMainTab === 'landing' && <LandingPromoView />}
        {activeMainTab === 'user_app' && <UserAppView onTriggerAlert={() => setActiveMainTab('responder')} />}
        {activeMainTab === 'responder' && <ResponderView />}
      </main>
    </div>
  );
}

// ==========================================
// 1. LANDING & PROMO VIEW 
// ==========================================
function LandingPromoView() {
  return (
    <div className="w-full max-w-5xl bg-[#0B031B] rounded-2xl shadow-2xl overflow-hidden border border-gray-800 flex flex-col h-[85vh] overflow-y-auto">
      {/* Hero Section */}
      <div className="relative p-12 pb-24 border-b border-purple-900/30">
        <div className="absolute top-0 right-10 w-64 h-full opacity-60 flex justify-end items-center pointer-events-none">
          <div className="w-32 h-64 bg-gradient-to-b from-cyan-400 to-blue-700 rounded-t-full opacity-80 blur-[2px] shadow-[0_0_50px_rgba(0,255,255,0.4)] relative flex justify-center pt-4">
            <div className="w-48 h-12 bg-cyan-200 rounded-[100%] absolute -top-4 shadow-[0_0_30px_rgba(255,255,255,0.8)]"></div>
          </div>
        </div>

        <div className="relative z-10 max-w-2xl">
          <h1 className="text-5xl font-bold text-white mb-4 leading-tight">
            Real-Time Dashboard for <br /> Highway Accident
          </h1>
          <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 mb-8">
            Detection & Monitoring
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-xl">
            This project involves developing an advanced real-time dashboard for detecting and monitoring highway accidents. Using a network of sensors and cameras, the system continuously analyzes traffic conditions with sophisticated algorithms to identify accidents.
          </p>
          <button
            onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-fuchsia-600 text-white font-bold shadow-[0_0_15px_rgba(0,255,255,0.4)] hover:scale-105 transition-transform"
          >
            See more
          </button>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div id="features" className="p-12 bg-[#0F0524]">
        <h3 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 mb-10">
          WHY <br /><span className="text-white">CHOOSE US ?</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard title="Cutting-Edge Technology" desc="Latest real-time monitoring advancements." icon="🚀" />
          <FeatureCard title="Rapid Emergency Response" desc="Immediate alerts for faster response." icon="⏱️" />
          <FeatureCard title="Comprehensive Coverage" desc="Reliable monitoring across highways." icon="📡" />
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ title, desc, icon }) {
  return (
    <div className="bg-[#1A0B2E] p-6 rounded-2xl border border-purple-900/40 hover:border-purple-500/50 transition-colors">
      <h4 className="text-white font-bold mb-2">{title}</h4>
      <p className="text-gray-400 text-xs mb-6">{desc}</p>
      <div className="h-24 bg-[#110620] rounded-xl flex items-center justify-center text-4xl shadow-inner border border-white/5">
        {icon}
      </div>
    </div>
  );
}

// ==========================================
// 2. USER APP (Sender) - Mobile Frame
// ==========================================
function UserAppView({ onTriggerAlert }) {
  const [currentTab, setCurrentTab] = useState('sos'); // live, sos, medic, vehicle, home, contacts, sending, add_contact, settings
  const [countdown, setCountdown] = useState(5);
  const [contacts, setContacts] = useState([
    { id: 1, name: "Sanya Kalra", phone: "(617) •••••••" },
    { id: 2, name: "Jennifer Goodell", phone: "(603) •••••••" }
  ]);
  const [medicProfile, setMedicProfile] = useState({
    name: "Vivek Sharma",
    blood: "O+",
    dob: "12/05/98",
    weight: "72kg",
    allergies: ["Peanut Allergy", "Asthma", "Diabetic"]
  });
  const [crashDetectionEnabled, setCrashDetectionEnabled] = useState(false);

  useEffect(() => {
    let timer;
    if (currentTab === 'sending' && countdown > 0) {
      timer = setTimeout(() => setCountdown(c => c - 1), 1000);
    } else if (currentTab === 'sending' && countdown === 0) {
      onTriggerAlert();
    }
    return () => clearTimeout(timer);
  }, [currentTab, countdown, onTriggerAlert]);

  const triggerSOS = () => {
    setCountdown(5);
    setCurrentTab('sending');
  };

  return (
    <div className="w-[380px] max-w-full h-[800px] bg-black rounded-[3rem] shadow-2xl overflow-hidden border-[8px] border-gray-900 relative flex flex-col font-sans">
      {/* Dynamic Status Bar */}
      <div className="h-7 w-full flex justify-between items-center px-6 pt-2 text-xs font-medium z-50 absolute top-0 text-white mix-blend-difference">
        <span>9:41</span>
        <div className="flex space-x-1.5 items-center">
          <div className="w-4 h-3 bg-white rounded-sm"></div>
          <div className="w-3 h-3 bg-white rounded-full"></div>
        </div>
      </div>

      {/* Screen Content */}
      <div className="flex-grow overflow-hidden relative">
        {currentTab === 'live' && <LiveScreen />}
        {currentTab === 'sos' && <SOSScreen onTrigger={triggerSOS} onOpenContacts={() => setCurrentTab('contacts')} />}
        {currentTab === 'medic' && <MedicScreen profile={medicProfile} />}
        {currentTab === 'vehicle' && <VehicleScreen onTriggerAlert={onTriggerAlert} />}
        {currentTab === 'home' && <HomeScreen onSOS={() => setCurrentTab('sos')} setCurrentTab={setCurrentTab} />}

        {currentTab === 'contacts' && (
          <ContactsScreen
            contacts={contacts}
            onBack={() => setCurrentTab('sos')}
            onAdd={() => setCurrentTab('add_contact')}
            onDelete={(id) => setContacts(contacts.filter(c => c.id !== id))}
          />
        )}
        {currentTab === 'add_contact' && (
          <AddContactScreen
            onCancel={() => setCurrentTab('contacts')}
            onSave={(newContact) => {
              setContacts([...contacts, { ...newContact, id: Date.now() }]);
              setCurrentTab('contacts');
            }}
          />
        )}
        {currentTab === 'settings' && <SettingsScreen onBack={() => setCurrentTab('home')} profile={medicProfile} onUpdateProfile={setMedicProfile} />}
        {currentTab === 'sending' && <SendingScreen countdown={countdown} onCancel={() => setCurrentTab('sos')} onSend={onTriggerAlert} contacts={contacts} />}
      </div>

      {/* Mobile Bottom Nav */}
      {(['live', 'sos', 'medic', 'vehicle', 'home'].includes(currentTab)) && (
        <div className="bg-[#0A0A0A] border-t border-gray-800 flex justify-between px-6 py-4 pb-8 text-gray-500 z-50">
          <NavIcon icon={<Crosshair />} label="Live" active={currentTab === 'live'} onClick={() => setCurrentTab('live')} />
          <NavIcon icon={<ShieldAlert />} label="SOS" active={currentTab === 'sos'} onClick={() => setCurrentTab('sos')} isRed />
          <NavIcon icon={<Activity />} label="Medic" active={currentTab === 'medic'} onClick={() => setCurrentTab('medic')} />
          <NavIcon icon={<Car />} label="Vehicle" active={currentTab === 'vehicle'} onClick={() => setCurrentTab('vehicle')} />
          <NavIcon icon={<Home />} label="Home" active={currentTab === 'home'} onClick={() => setCurrentTab('home')} />
        </div>
      )}
    </div>
  );
}

function NavIcon({ icon, label, active, onClick, isRed }) {
  return (
    <button onClick={onClick} className={`flex flex-col items-center space-y-1 transition-colors ${active ? (isRed ? 'text-red-500' : 'text-blue-500') : 'text-gray-500'}`}>
      {React.cloneElement(icon, { size: 24, strokeWidth: active ? 2.5 : 1.5 })}
      <span className="text-[10px]">{label}</span>
    </button>
  );
}

// --- 2.1 LIVE SCREEN ---
function LiveScreen() {
  return (
    <div className="h-full bg-white flex flex-col pt-12">
      <div className="px-6 py-4 flex justify-between items-end bg-white relative z-10 shadow-sm border-b">
        <div>
          <h2 className="text-2xl font-bold text-[#1a1b41]">Hi Vivek</h2>
          <p className="text-gray-500 text-sm">Good morning!</p>
        </div>
        <div className="text-right text-xs text-gray-500">
          Sector 11 , Faridabad<br />121006
        </div>
      </div>

      <div className="flex-grow relative bg-[#EBF0F5] overflow-hidden">
        {/* Fake streets */}
        <div className="absolute inset-0 opacity-40">
          <div className="absolute top-1/4 left-0 w-full h-4 bg-white transform -rotate-12"></div>
          <div className="absolute top-1/2 left-0 w-full h-6 bg-white transform rotate-6"></div>
          <div className="absolute top-0 left-1/3 w-4 h-full bg-white transform rotate-12"></div>
          <div className="absolute top-0 right-1/4 w-6 h-full bg-white transform -rotate-6"></div>
        </div>

        {/* Geofence Circle */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-400/20 border border-blue-400/40 rounded-full flex items-center justify-center animate-pulse">
          <div className="w-2 h-2 bg-blue-500 rounded-full absolute"></div>
          <MapPin className="text-green-600 drop-shadow-lg mb-6" fill="currentColor" size={32} />
          {/* Nearby Points */}
          <div className="absolute top-12 left-10 w-3 h-3 bg-gray-800 rounded-full"></div>
          <div className="absolute bottom-12 right-16 w-3 h-3 bg-gray-800 rounded-full"></div>
          <div className="absolute top-20 right-10 bg-blue-500 text-white p-1 rounded"><BusIcon size={12} /></div>
        </div>
      </div>
    </div>
  );
}
const BusIcon = ({ size }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 6v6" /><path d="M15 6v6" /><path d="M2 12h19.6" /><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" /><circle cx="7" cy="18" r="2" /><path d="M9 18h5" /><circle cx="16" cy="18" r="2" /></svg>;

// --- 2.2 SOS SCREEN ---
function SOSScreen({ onTrigger, onOpenContacts }) {
  return (
    <div className="h-full flex flex-col bg-[#161618] text-white pt-12 relative overflow-y-auto">
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"></div>

      <div className="flex justify-between items-center px-6 py-4 z-10">
        <Menu className="text-gray-400" />
        <Bell className="text-gray-400" />
      </div>

      <div className="text-center px-8 mt-2 z-10">
        <h2 className="text-3xl font-bold mb-2 tracking-wide">SOS</h2>
        <p className="text-gray-400 text-xs">We are always here in case of emergencies!<br />Tap to initiate emergency protocol!</p>
      </div>

      <div className="flex-grow flex items-center justify-center relative z-10 py-4">
        <div className="relative cursor-pointer group" onClick={onTrigger}>
          <div className="absolute inset-0 bg-red-600 rounded-full animate-ping opacity-20 duration-1000"></div>
          <div className="absolute -inset-6 bg-red-500/10 rounded-full blur-2xl"></div>
          <button className="w-48 h-48 bg-gradient-to-br from-[#EF4444] to-[#B91C1C] rounded-full shadow-[0_0_50px_rgba(220,38,38,0.4)] flex items-center justify-center border-[6px] border-[#FCA5A5]/20 relative z-10 group-active:scale-95 transition-transform">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-16 h-16 text-white">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 19.5v-.75a7.5 7.5 0 00-7.5-7.5H4.5m0-6.75h.75c7.87 0 14.25 6.38 14.25 14.25v.75M6 18.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
            </svg>
          </button>
        </div>
      </div>

      <div className="px-6 pb-6 z-10 space-y-6">
        <div className="flex space-x-3 justify-between">
          <ToggleCard title="Location Sharing" icon={<MapPin size={18} className="text-red-400" />} active={true} color="red" />
          <ToggleCard title="Device Geofencing" icon={<MapIconStyled size={18} className="text-blue-400" />} active={false} color="gray" />
          <ToggleCard title="Inactivity Tracking" icon={<MessageSquare size={18} className="text-red-400" />} active={true} color="red" />
        </div>

        <div className="bg-[#1C1C1E] rounded-2xl p-4 flex justify-around items-center border border-gray-800/50 cursor-pointer hover:bg-[#252528] transition-colors">
          <button onClick={() => alert("Calling Ambulance...")} className="flex items-center space-x-2 text-sm">
            <span>🚑 Ambulance:</span> <span className="text-red-500 font-bold">911</span>
          </button>
          <div className="w-px h-6 bg-gray-700"></div>
          <button onClick={() => alert("Calling Police...")} className="flex items-center space-x-2 text-sm">
            <span>👮 Police:</span> <span className="text-red-500 font-bold">100</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function ToggleCard({ title, icon, active, color }) {
  const [isOn, setIsOn] = useState(active);
  return (
    <div className="bg-[#1C1C1E] p-3 rounded-2xl flex-1 flex flex-col items-center text-center justify-between h-[130px] border border-gray-800/50 shadow-lg">
      <div className="bg-[#2C2C2E] p-2.5 rounded-full mb-1">{icon}</div>
      <span className="text-[10px] text-gray-400 mb-2 leading-tight font-medium">{title}</span>
      <div
        className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors duration-300 ${isOn ? 'bg-green-500' : 'bg-gray-600'}`}
        onClick={() => setIsOn(!isOn)}
      >
        <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 shadow-sm transition-transform duration-300 ${isOn ? 'translate-x-5' : 'translate-x-0.5'}`}></div>
      </div>
    </div>
  );
}
const MapIconStyled = ({ className }) => <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon><line x1="8" y1="2" x2="8" y2="18"></line><line x1="16" y1="6" x2="16" y2="22"></line></svg>;


// --- 2.3 MEDIC SCREEN ---
function MedicScreen({ profile }) {
  return (
    <div className="h-full bg-gray-50 flex flex-col pt-12 overflow-y-auto font-sans">
      <div className="px-6 pb-4 flex items-center space-x-2">
        <Activity className="text-red-500" size={28} />
        <h1 className="text-2xl font-bold text-gray-900">Medic Profile</h1>
      </div>

      <div className="px-6 mb-6">
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
          {/* Background Pulse */}
          <div className="absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>

          <div className="flex justify-between items-start mb-6 relative z-10">
            <div>
              <div className="text-blue-200 text-xs font-bold tracking-wider mb-1">NAME</div>
              <div className="text-2xl font-bold">{profile.name}</div>
            </div>
            <div className="w-16 h-16 rounded-full border-4 border-white/20 overflow-hidden bg-blue-400">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Vivek" alt="avatar" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 relative z-10">
            <div>
              <div className="text-blue-200 text-xs font-bold tracking-wider mb-1">BLOOD</div>
              <div className="text-xl font-bold">{profile.blood}</div>
            </div>
            <div>
              <div className="text-blue-200 text-xs font-bold tracking-wider mb-1">DOB</div>
              <div className="text-xl font-bold">{profile.dob}</div>
            </div>
            <div>
              <div className="text-blue-200 text-xs font-bold tracking-wider mb-1">WEIGHT</div>
              <div className="text-xl font-bold">{profile.weight}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 mb-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center space-x-2 mb-4 text-orange-500">
            <AlertTriangle size={20} />
            <h3 className="font-bold text-gray-900">Critical Info</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {profile.allergies.map((tag, i) => (
              <span key={i} className={`px-4 py-2 rounded-full text-sm font-bold ${i === 0 ? 'bg-red-50 text-red-600' :
                i === 1 ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'
                }`}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="px-6 pb-20">
        <h3 className="font-bold text-gray-900 mb-4 text-lg">Nearby Hospitals</h3>
        <div className="space-y-4">
          <HospitalCard name="Apollo Hospital" address="Sector 19, Faridabad" dist="1.2 km" />
          <HospitalCard name="Fortis Escorts" address="Neelam Bata Rd" dist="3.5 km" />
          <HospitalCard name="Metro Heart Inst." address="Sector 16A" dist="4.1 km" />
        </div>
      </div>
    </div>
  );
}

function HospitalCard({ name, address, dist }) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-red-500 font-bold text-xl">+</div>
        <div>
          <div className="font-bold text-gray-900">{name}</div>
          <div className="text-gray-500 text-xs">{address}</div>
        </div>
      </div>
      <div className="flex flex-col items-end space-y-2">
        <span className="text-blue-600 text-xs font-bold bg-blue-50 px-2 py-1 rounded">{dist}</span>
        <a href="tel:911" className="bg-[#00C853] hover:bg-green-600 text-white text-xs font-bold px-4 py-2 rounded-full transition-colors">
          Call
        </a>
      </div>
    </div>
  );
}

// --- 2.4 VEHICLE SCREEN ---
function VehicleScreen({ onTriggerAlert }) {
  const [crashDetectionEnabled, setCrashDetectionEnabled] = useState(false); // Local state for demo if not passed

  return (
    <div className="h-full bg-[#0F0F11] text-white flex flex-col pt-12 overflow-y-auto">
      <div className="px-6 py-4 flex justify-between items-center border-b border-gray-800">
        <h2 className="text-2xl font-bold">My Vehicle</h2>
        <div className="bg-green-500/20 text-green-500 px-3 py-1 rounded-full text-xs font-bold border border-green-500/30">
          CONNECTED
        </div>
      </div>

      <div className="p-6 flex flex-col items-center">
        {/* Car Visual */}
        <div className="relative w-full h-40 flex items-center justify-center mb-8">
          <div className="absolute inset-0 bg-blue-500/10 rounded-full filter blur-3xl"></div>
          <Car size={120} className="text-gray-300 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
          {/* Sensor Points */}
          <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
          <div className="absolute top-1/2 right-1/4 w-2 h-2 bg-green-400 rounded-full animate-ping delay-75"></div>
          <div className="absolute bottom-4 left-1/2 w-2 h-2 bg-green-400 rounded-full animate-ping delay-150"></div>
        </div>

        {/* Diagnostics Grid */}
        <div className="grid grid-cols-2 gap-4 w-full mb-6">
          <VehicleStat title="Engine" value="Good" icon={<Activity size={18} className="text-green-400" />} color="text-green-400" />
          <VehicleStat title="Battery" value="92%" icon={<Battery size={18} className="text-blue-400" />} color="text-blue-400" />
          <VehicleStat title="Tire Pressure" value="32 PSI" icon={<Gauge size={18} className="text-yellow-400" />} color="text-yellow-400" />
          <VehicleStat title="Oil Level" value="85%" icon={<Droplet size={18} className="text-purple-400" />} color="text-purple-400" />
        </div>

        {/* Crash Detection Toggle */}
        <div className="w-full bg-[#1C1C1E] p-4 rounded-2xl border border-gray-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-red-500/20 p-2 rounded-full text-red-500">
              <AlertTriangle size={20} />
            </div>
            <div>
              <h4 className="font-bold text-sm">Crash Detection</h4>
              <p className="text-xs text-gray-500">Auto-trigger SOS on impact</p>
            </div>
          </div>
          <div
            className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${crashDetectionEnabled ? 'bg-green-500' : 'bg-gray-600'}`}
            onClick={() => setCrashDetectionEnabled(!crashDetectionEnabled)}
          >
            <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 transition-transform ${crashDetectionEnabled ? 'translate-x-5' : 'translate-x-0.5'}`}></div>
          </div>
        </div>

        {/* Crash Detection Details / Demo */}
        {crashDetectionEnabled && (
          <div className="mt-4 w-full animate-in fade-in slide-in-from-top-2">
            <div className="bg-red-500/10 border border-red-500/30 p-4 rounded-xl text-center">
              <p className="text-red-400 text-xs font-bold mb-3">DEMO MODE ACTIVE</p>
              <button
                onClick={() => onTriggerAlert()}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-6 rounded-full text-sm shadow-[0_0_15px_rgba(239,68,68,0.4)] transition-all active:scale-95"
              >
                SIMULATE CRASH
              </button>
              <p className="text-gray-500 text-[10px] mt-2">Pressing this will instantly trigger the Responder Alert sequence.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function VehicleStat({ title, value, icon, color }) {
  return (
    <div className="bg-[#161618] p-4 rounded-2xl border border-gray-800 flex flex-col items-start">
      <div className="flex justify-between w-full mb-2">
        <span className="text-gray-500 text-xs">{title}</span>
        {icon}
      </div>
      <span className={`text-xl font-bold ${color}`}>{value}</span>
    </div>
  );
}

// --- 2.5 HOME SCREEN ---
function HomeScreen({ onSOS, setCurrentTab }) {
  return (
    <div className="h-full bg-gray-50 flex flex-col pt-12">
      <div className="p-6 pb-2">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Welcome Back,</h1>
            <p className="text-gray-500">Your systems are active.</p>
          </div>
          <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-200" onClick={() => setCurrentTab('settings')}>
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Vivek" alt="avatar" />
          </div>
        </div>

        {/* Safety Score */}
        <div className="bg-[#1a1b41] rounded-2xl p-6 text-white shadow-xl mb-6 relative overflow-hidden">
          <div className="absolute right-0 bottom-0 opacity-10">
            <ShieldAlert size={140} />
          </div>
          <div className="relative z-10">
            <p className="text-blue-200 text-sm font-medium mb-1">Safety Score</p>
            <div className="flex items-end space-x-2">
              <span className="text-5xl font-bold">98</span>
              <span className="text-lg text-green-400 mb-2">Excellent</span>
            </div>
            <p className="text-xs text-gray-400 mt-2">You are protected by SecureNest.</p>
          </div>
        </div>

        {/* Quick Actions */}
        <h3 className="font-bold text-gray-800 mb-3 text-sm uppercase tracking-wider">Quick Actions</h3>
        <div className="flex space-x-4 mb-6">
          <button onClick={onSOS} className="flex-1 bg-red-50 border border-red-100 p-4 rounded-xl flex flex-col items-center justify-center space-y-2 shadow-sm hover:bg-red-100 transition-colors">
            <div className="bg-red-500 text-white p-2 rounded-full"><ShieldAlert size={20} /></div>
            <span className="text-xs font-bold text-red-700">Test SOS</span>
          </button>
          <button onClick={() => setCurrentTab('contacts')} className="flex-1 bg-white border border-gray-100 p-4 rounded-xl flex flex-col items-center justify-center space-y-2 shadow-sm">
            <div className="bg-blue-500 text-white p-2 rounded-full"><Users size={20} /></div>
            <span className="text-xs font-bold text-gray-700">Contacts</span>
          </button>
          <button onClick={() => setCurrentTab('settings')} className="flex-1 bg-white border border-gray-100 p-4 rounded-xl flex flex-col items-center justify-center space-y-2 shadow-sm">
            <div className="bg-orange-500 text-white p-2 rounded-full"><Settings size={20} /></div>
            <span className="text-xs font-bold text-gray-700">Settings</span>
          </button>
        </div>

        {/* Recent Activity */}
        <h3 className="font-bold text-gray-800 mb-3 text-sm uppercase tracking-wider">Recent Activity</h3>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-2">
          <div className="flex items-center p-3 border-b border-gray-50">
            <div className="bg-green-100 p-2 rounded-full mr-3 text-green-600"><CheckCircle size={16} /></div>
            <div className="flex-grow">
              <p className="text-xs font-bold text-gray-800">System Check</p>
              <p className="text-[10px] text-gray-400">All sensors operational</p>
            </div>
            <span className="text-[10px] text-gray-400">2h ago</span>
          </div>
          <div className="flex items-center p-3">
            <div className="bg-blue-100 p-2 rounded-full mr-3 text-blue-600"><MapPin size={16} /></div>
            <div className="flex-grow">
              <p className="text-xs font-bold text-gray-800">Location Updated</p>
              <p className="text-[10px] text-gray-400">Sector 11, Faridabad</p>
            </div>
            <span className="text-[10px] text-gray-400">5m ago</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- 2.6 HELPERS ---
function ContactsScreen({ onBack, onAdd, contacts, onDelete }) {
  return (
    <div className="h-full bg-gray-200 flex flex-col pt-8 text-black">
      <div className="bg-[#002D62] text-white flex items-center p-4">
        <button onClick={onBack} className="mr-4"><ChevronRight className="rotate-180" /></button>
        <h2 className="text-lg font-medium">Lifeline</h2>
      </div>
      <div className="p-4 space-y-3 flex-grow overflow-y-auto">
        {contacts.map(contact => (
          <ContactCard
            key={contact.id}
            name={contact.name}
            phone={contact.phone}
            onEdit={() => alert(`Edit ${contact.name}`)}
            onDelete={() => onDelete(contact.id)}
          />
        ))}
        {contacts.length === 0 && <p className="text-center text-gray-500 mt-10">No contacts added yet.</p>}
      </div>
      <div className="p-4">
        <button onClick={onAdd} className="w-full bg-[#002D62] text-white py-4 font-medium text-sm shadow-md hover:bg-[#001f46]">
          ADD NEW CONTACT
        </button>
      </div>
    </div>
  );
}

function ContactCard({ name, phone, onEdit, onDelete }) {
  return (
    <div className="bg-white p-4 shadow-sm border border-gray-100 flex justify-between items-center">
      <div>
        <div className="text-blue-900 font-medium mb-1">{name}</div>
        <div className="text-gray-500 text-sm">{phone}</div>
      </div>
      <div className="flex flex-col space-y-2">
        <button onClick={onEdit} className="text-orange-500 p-1"><Edit size={16} /></button>
        <button onClick={onDelete} className="text-red-500 p-1"><Trash size={16} /></button>
      </div>
    </div>
  );
}

function AddContactScreen({ onCancel, onSave }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  return (
    <div className="h-full bg-gray-50 flex flex-col pt-8 text-gray-900">
      <div className="bg-white p-4 border-b flex items-center justify-between">
        <button onClick={onCancel} className="text-blue-600 font-medium text-sm">Cancel</button>
        <h2 className="font-bold">New Contact</h2>
        <button
          onClick={() => { if (name && phone) onSave({ name, phone }); }}
          className={`font-bold text-sm ${name && phone ? 'text-blue-600' : 'text-gray-300'}`}
          disabled={!name || !phone}
        >
          Save
        </button>
      </div>
      <div className="p-6 space-y-4">
        <div className="bg-white p-4 rounded-xl border border-gray-200">
          <input
            type="text"
            placeholder="Name"
            className="w-full bg-transparent outline-none text-lg mb-4 border-b pb-2"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoFocus
          />
          <input
            type="tel"
            placeholder="Phone"
            className="w-full bg-transparent outline-none text-lg"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <p className="text-xs text-gray-500 px-2">This contact will be notified immediately when SOS is triggered.</p>
      </div>
    </div>
  );
}

function SettingsScreen({ onBack, profile, onUpdateProfile }) {
  const [showSettings, setShowSettings] = useState(false);
  const [localProfile, setLocalProfile] = useState(profile || {});

  return (
    <div className="h-full bg-gray-50 flex flex-col pt-8 text-gray-900 relative">
      <div className="bg-white p-4 border-b flex items-center">
        <button onClick={onBack} className="mr-3"><ChevronRight className="rotate-180" /></button>
        <h2 className="font-bold text-lg">Settings</h2>
      </div>
      <div className="p-4 space-y-6">
        {/* Settings Sub-modal */}
        {showSettings && (
          <div className="absolute inset-0 bg-white z-50 animate-in slide-in-from-bottom">
            <div className="p-4 border-b flex items-center justify-between bg-gray-50">
              <button onClick={() => setShowSettings(false)} className="text-blue-600 font-medium">Cancel</button>
              <h3 className="font-bold">Edit Medical Profile</h3>
              <button onClick={() => { onUpdateProfile({ ...localProfile, allergies: localProfile.allergies.filter(Boolean) }); setShowSettings(false); }} className="text-blue-600 font-bold">Done</button>
            </div>
            <div className="p-6 space-y-4 overflow-y-auto h-[calc(100%-60px)]">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Full Name</label>
                <input type="text" value={localProfile.name} onChange={e => setLocalProfile({ ...localProfile, name: e.target.value })} className="w-full border-b border-gray-300 py-2 outline-none font-medium" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase">Blood Type</label>
                  <input type="text" value={localProfile.blood} onChange={e => setLocalProfile({ ...localProfile, blood: e.target.value })} className="w-full border-b border-gray-300 py-2 outline-none font-medium" />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase">Weight</label>
                  <input type="text" value={localProfile.weight} onChange={e => setLocalProfile({ ...localProfile, weight: e.target.value })} className="w-full border-b border-gray-300 py-2 outline-none font-medium" />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Date of Birth</label>
                <input type="text" value={localProfile.dob} onChange={e => setLocalProfile({ ...localProfile, dob: e.target.value })} className="w-full border-b border-gray-300 py-2 outline-none font-medium" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Conditions / Allergies (Comma separated)</label>
                <textarea
                  value={localProfile.allergies.join(", ")}
                  onChange={e => setLocalProfile({ ...localProfile, allergies: e.target.value.split(",").map(s => s.trim()) })}
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none font-medium h-24 resize-none bg-gray-50"
                />
              </div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <SettingsItem icon={<Bell size={18} />} title="Notifications" hasToggle defaultOn />
          <SettingsItem icon={<ShieldAlert size={18} />} title="Emergency Alerts" hasToggle defaultOn />
          <SettingsItem icon={<MapPin size={18} />} title="Location Services" hasToggle defaultOn />
          <div onClick={() => setShowSettings(true)}>
            <SettingsItem icon={<Activity size={18} />} title="Medical Details" hasArrow />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <SettingsItem icon={<Users size={18} />} title="Account Privacy" hasArrow />
          <SettingsItem icon={<CheckCircle size={18} />} title="System Check" hasArrow />
        </div>

        <button className="w-full bg-white p-4 rounded-xl border border-gray-200 text-red-500 font-bold text-center">
          Log Out
        </button>
      </div>
    </div>
  );
}

function SettingsItem({ icon, title, hasToggle, defaultOn, hasArrow }) {
  const [isOn, setIsOn] = useState(defaultOn);
  return (
    <div className="flex items-center justify-between p-4 border-b border-gray-100 last:border-0 hover:bg-gray-50">
      <div className="flex items-center space-x-3 text-gray-700">
        {icon}
        <span className="font-medium">{title}</span>
      </div>
      {hasToggle && (
        <div
          className={`w-10 h-6 rounded-full relative cursor-pointer transition-colors duration-200 ${isOn ? 'bg-green-500' : 'bg-gray-300'}`}
          onClick={() => setIsOn(!isOn)}
        >
          <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 shadow-sm transition-transform duration-200 ${isOn ? 'translate-x-4.5' : 'translate-x-0.5'}`}></div>
        </div>
      )}
      {hasArrow && <ChevronRight size={18} className="text-gray-400" />}
    </div>
  );
}

function SendingScreen({ countdown, onCancel, onSend, contacts }) {
  return (
    <div className="h-full bg-[#C8CBCD] flex flex-col items-center justify-center pt-8 text-[#002D62]">
      <div className="text-orange-400 mb-6">
        <Bell size={64} className="animate-bounce" fill="currentColor" />
      </div>
      <h3 className="font-bold text-lg mb-4">Emergency Contacts</h3>
      <div className="w-full px-8 text-sm mb-8 space-y-1">
        {contacts?.map(c => (
          <div key={c.id} className="flex justify-between"><span>{c.name}</span><span>{c.phone}</span></div>
        ))}
        {(!contacts || contacts.length === 0) && <p className="text-center text-italic opacity-50">No contacts configured!</p>}
      </div>
      <h3 className="font-bold text-lg mb-2">Message to send:</h3>
      <p className="text-sm italic mb-2">string/emergencymessage</p>
      <p className="italic text-sm mb-12">seconds remaining: {countdown}</p>
      <div className="flex w-full px-8 space-x-4">
        <button onClick={onCancel} className="flex-1 bg-[#002D62] text-white py-4 text-sm font-medium shadow-md">CANCEL TEXT</button>
        <button onClick={onSend} className="flex-1 bg-[#002D62] text-white py-4 text-sm font-medium shadow-md">SEND TEXT</button>
      </div>
    </div>
  );
}

// ==========================================
// 3. RESPONDER VIEW 
// ==========================================
function ResponderView() {
  const [showNotification, setShowNotification] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalExpanded, setModalExpanded] = useState(false);
  const [resolved, setResolved] = useState(false);

  useEffect(() => {
    if (showNotification) {
      const timer = setTimeout(() => { setShowNotification(false); setShowModal(true); }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showNotification]);

  const handleResolve = () => {
    setResolved(true);
    setShowModal(false);
    setModalExpanded(false);
  };

  return (
    <div className="flex space-x-8">
      {/* Left Panel - SMS Notification Simulation */}
      <div className="hidden lg:flex flex-col justify-center items-end mr-10 space-y-6">
        <div className="w-[300px] bg-white rounded-lg shadow-xl overflow-hidden border border-gray-200 font-sans">
          {/* SMS Header */}
          <div className="bg-[#FFA000] p-4 flex justify-between items-center text-white shadow-md">
            <div className="flex items-center space-x-3">
              <Navigation size={22} className="fill-current" />
              <div>
                <h3 className="font-bold text-xl tracking-wide">Sanya</h3>
                <p className="text-xs opacity-90 font-medium tracking-widest">(617) •••••••</p>
              </div>
            </div>
            <Phone size={24} />
          </div>

          {/* SMS Body */}
          <div className="h-[400px] bg-[#F1F3F4] p-4 flex flex-col overflow-y-auto">
            <div className="text-center text-gray-400 text-xs font-medium mb-6 mt-2">Sat, 12/10/2016</div>

            {/* Initial Alert */}
            <div className="flex items-end space-x-2 mb-6">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-500 shrink-0 mb-1">
                <Users size={16} />
              </div>
              <div className="bg-[#E3F2FD] p-3 rounded-2xl rounded-bl-none max-w-[240px] shadow-sm">
                <p className="text-sm text-gray-900 leading-relaxed font-medium">
                  <strong>Alert!</strong> It appears that Shantanu Bobhate may have been in a car accident.<br />
                  Location: 179 Ruggles Street.
                </p>
                <div className="text-right text-[10px] text-gray-400 mt-1 font-medium">4:03 PM</div>
              </div>
            </div>

            {/* Resolved Message */}
            {resolved && (
              <div className="flex items-end space-x-2 mb-6 animate-in fade-in slide-in-from-bottom-2">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0 mb-1">
                  <Users size={16} />
                </div>
                <div className="bg-[#DBF6C6] p-4 rounded-2xl rounded-bl-none max-w-[240px] shadow-sm border border-green-100">
                  <p className="text-sm text-gray-900 leading-relaxed flex items-center font-bold">
                    <CheckCircle size={16} className="text-green-600 mr-2" />
                    Incident Resolved.
                  </p>
                  <div className="text-right text-[10px] text-gray-400 mt-1 font-medium">Now</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Map */}
      <div className="w-[380px] max-w-full h-[800px] bg-[#EFEFEF] rounded-[3rem] shadow-2xl overflow-hidden border-[8px] border-[#0F172A] relative flex flex-col">
        {showNotification && (
          <div className="absolute inset-0 z-50 bg-gradient-to-br from-purple-600 via-blue-500 to-pink-500 flex flex-col p-4 pt-12 animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="text-center text-white mb-8"><div className="text-6xl font-light tracking-wider mb-2">9:41</div></div>
            <div className="bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-xl cursor-pointer" onClick={() => { setShowNotification(false); setShowModal(true); }}>
              <div className="flex justify-between items-center mb-1">
                <div className="flex items-center space-x-1.5 text-xs text-gray-500"><ShieldAlert size={14} className="text-black" /> <span className="font-semibold">SECURENEST</span></div>
                <span className="text-xs text-gray-400">now</span>
              </div>
              <h4 className="font-bold text-gray-900 text-sm">Emergency Alert triggered</h4>
              <p className="text-gray-800 text-sm">Leena has triggered SOS !!</p>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="bg-transparent p-6 pt-12 flex justify-between items-center z-20 absolute top-0 left-0 right-0">
          <div className="w-10 h-10 rounded-full bg-pink-200 overflow-hidden border-2 border-white shadow-sm flex items-center justify-center">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="avatar" />
          </div>
          <h1 className="text-[#EAB308] font-bold text-xl tracking-tight">SecureNest</h1>
          <Bell size={24} className="text-gray-600" />
        </div>

        {/* Map Area */}
        <div className="absolute inset-0 z-0 bg-[#E5E5E5] flex items-center justify-center">
          {/* Map Placeholder Grid */}
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

          {/* Custom Marker */}
          <div className="relative flex flex-col items-center animate-bounce">
            <div className="w-16 h-16 rounded-full border-4 border-white shadow-lg overflow-hidden relative z-10 bg-gray-200">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Granny" alt="monitor" className="w-full h-full object-cover" />
            </div>
            <div className="bg-gray-900 text-white text-[10px] font-bold px-2 py-1 rounded mt-[-10px] z-20 shadow-md">
              Mumbai University
            </div>
            <div className="w-4 h-4 bg-gray-900 rotate-45 transform -translate-y-3 z-0"></div>
          </div>

          {/* Pulse Effect */}
          <div className="absolute w-64 h-64 bg-yellow-400/20 rounded-full animate-ping pointer-events-none"></div>
        </div>

        {/* Sliding Bottom Sheet */}
        <div className={`absolute bottom-0 left-0 right-0 bg-white rounded-t-[2.5rem] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] transition-all duration-500 ease-in-out z-10 ${modalExpanded ? 'h-[55%]' : 'h-[30%]'}`}>
          <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mt-3 mb-6"></div>

          <div className="px-6 pb-8 space-y-4">
            <h3 className="text-[#DC2626] font-bold text-center text-lg mb-6">Leena has triggered SOS button !</h3>

            <button
              onClick={() => alert("Opening Navigation...")}
              className="w-full bg-[#F3F4F6] hover:bg-gray-200 transition-colors py-4 px-6 rounded-2xl flex items-center justify-between text-gray-800 font-bold mb-4"
            >
              <span className="text-gray-900 text-lg">Open navigation</span>
              <MapPin size={24} className="text-gray-900" />
            </button>

            <button
              onClick={handleResolve}
              className="w-full bg-[#E8F5E9] border-2 border-[#00C853] hover:bg-green-100 transition-colors py-4 rounded-2xl font-bold text-[#00C853] text-lg flex items-center justify-center"
            >
              Resolve <CheckCircle size={24} className="ml-2" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
