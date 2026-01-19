
import React from 'react';
import { Search, MessageCircle } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white px-4 py-2 flex items-center justify-between border-b border-gray-200 shrink-0">
      <h1 className="text-[#1877F2] text-2xl font-bold tracking-tight">SocialConnect</h1>
      <div className="flex space-x-2">
        <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
          <Search className="w-5 h-5 text-gray-700" />
        </button>
        <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors relative">
          <MessageCircle className="w-5 h-5 text-gray-700" />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">2</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
