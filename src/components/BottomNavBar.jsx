import React from 'react';
import './BottomNavBar.css';
import { Home, Search, HeartHandshake, User, LayoutDashboard, ListOrdered, Settings } from 'lucide-react';

export const BottomNavBar = ({ activeTab = 'home', role = 'customer', onChange }) => {
  
  const customerTabs = [
    { id: 'home', label: 'Home', Icon: Home },
    { id: 'search', label: 'Search', Icon: Search },
    { id: 'sos', label: 'SOS Food', Icon: HeartHandshake },
    { id: 'profile', label: 'Profile', Icon: User }
  ];

  const merchantTabs = [
    { id: 'dashboard', label: 'Dashboard', Icon: LayoutDashboard },
    { id: 'orders', label: 'Orders', Icon: ListOrdered },
    { id: 'settings', label: 'Settings', Icon: Settings }
  ];

  const tabs = role === 'merchant' ? merchantTabs : customerTabs;

  return (
    <nav className="bottom-nav">
      <div className="bottom-nav__container">
        {tabs.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button 
              key={id}
              className={`bottom-nav__item ${isActive ? 'bottom-nav__item--active' : ''}`}
              onClick={() => onChange && onChange(id)}
            >
              <div className="bottom-nav__icon-wrapper">
                <Icon 
                  size={24} 
                  strokeWidth={isActive ? 2.5 : 1.5} 
                />
              </div>
              <span className="bottom-nav__label">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
