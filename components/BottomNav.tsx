
import React from 'react';
import { Home, Users, Tv, ShoppingBag, Bell, Menu } from 'lucide-react';
import { ViewType } from '../types';

interface BottomNavProps {
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeView, onViewChange }) => {
  const tabs = [
    { id: 'feed', icon: Home, label: 'Home' },
    { id: 'friends', icon: Users, label: 'Friends' },
    { id: 'watch', icon: Tv, label: 'Watch' },
    { id: 'marketplace', icon: ShoppingBag, label: 'Market' },
    { id: 'notifications', icon: Bell, label: 'Notifications', badge: 3 },
    { id: 'menu', icon: Menu, label: 'Menu' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 flex items-center justify-around py-2 px-1 z-50">
      {tabs.map(tab => {
        const Icon = tab.icon;
        const isActive = activeView === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onViewChange(tab.id as ViewType)}
            className={`flex flex-col items-center justify-center flex-1 py-1 rounded-lg transition-all relative ${isActive ? 'text-[#1877F2]' : 'text-gray-500 hover:bg-gray-100'}`}
          >
            <div className="relative">
              <Icon className={`w-6 h-6 ${isActive ? 'fill-current' : ''}`} />
              {tab.badge && (
                <span className="absolute -top-1 -right-1.5 bg-red-600 text-white text-[9px] font-bold px-1 rounded-full border border-white">
                  {tab.badge}
                </span>
              )}
            </div>
            {isActive && <div className="absolute -bottom-2 w-full h-0.5 bg-[#1877F2] rounded-t-full"></div>}
          </button>
        );
      })}
    </nav>
  );
};

export default BottomNav;
