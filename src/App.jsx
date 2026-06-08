import React, { useState } from 'react';
import './App.css';

// Screens
import { RoleSelectionScreen } from './pages/RoleSelectionScreen';
import { HomeScreen } from './pages/HomeScreen';
import { SosScreen } from './pages/SosScreen';
import { MerchantDashboardScreen } from './pages/MerchantDashboardScreen';

// Navigation
import { BottomNavBar } from './components/BottomNavBar';

function App() {
  const [userRole, setUserRole] = useState(null); // 'customer', 'merchant', or null
  const [activeTab, setActiveTab] = useState('home');

  const handleRoleSelect = (role) => {
    setUserRole(role);
    setActiveTab(role === 'merchant' ? 'dashboard' : 'home');
  };

  // Allow resetting role for prototype demo purposes
  const handleResetRole = () => setUserRole(null);

  const renderScreen = () => {
    if (!userRole) {
      return <RoleSelectionScreen onSelectRole={handleRoleSelect} />;
    }

    if (userRole === 'customer') {
      switch(activeTab) {
        case 'home':
          return <HomeScreen />;
        case 'sos':
          return <SosScreen />;
        // Placeholders for search and profile
        case 'search':
        case 'profile':
          return (
            <div style={{padding: 20, textAlign: 'center'}}>
              <h2>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Screen</h2>
              <p>Under construction for prototype.</p>
              <button onClick={handleResetRole} style={{marginTop: 20, padding: 10}}>Change Role</button>
            </div>
          );
        default:
          return <HomeScreen />;
      }
    }

    if (userRole === 'merchant') {
      switch(activeTab) {
        case 'dashboard':
          return <MerchantDashboardScreen />;
        // Placeholders for orders and settings
        case 'orders':
        case 'settings':
          return (
            <div style={{padding: 20, textAlign: 'center'}}>
              <h2>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Screen</h2>
              <p>Under construction for prototype.</p>
              <button onClick={handleResetRole} style={{marginTop: 20, padding: 10}}>Change Role</button>
            </div>
          );
        default:
          return <MerchantDashboardScreen />;
      }
    }
  };

  return (
    <div className="app-container">
      {renderScreen()}

      {/* Show Floating Bottom Nav only if a role is selected */}
      {userRole && (
        <BottomNavBar 
          activeTab={activeTab} 
          role={userRole} 
          onChange={setActiveTab} 
        />
      )}
    </div>
  );
}

export default App;
