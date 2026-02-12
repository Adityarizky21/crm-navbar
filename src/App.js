import React, { useState } from 'react';
import { Search, Home, FileText, Grid, User, ChevronRight } from 'lucide-react';

function App() {
  const [activeMenu, setActiveMenu] = useState('Settings');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const navItems = [
    { name: 'Home', icon: <Home size={18} />, type: 'icon' },
    { name: 'Activities' },
    { name: 'Relationships' },
    { name: 'Transactions' },
    { name: 'Inventory' },
    { name: 'Settings', hasDropdown: true },
    { name: 'Report' },
  ];

  return (
    <div className="min-h-screen bg-white font-sans">

      <div className="flex items-center justify-between border-b px-6 py-2">
        <div className="text-2xl font-bold text-gray-800">CRM</div>
        
        <div className="relative w-1/3">
          <input
            type="text"
            placeholder="Search..."
            className="w-full rounded border border-gray-300 bg-gray-50 px-4 py-1 focus:outline-none focus:ring-1 focus:ring-orange-500"
          />
          <Search className="absolute right-3 top-1.5 text-gray-400" size={18} />
        </div>
        
        <div className="flex items-center space-x-4 text-gray-500">
          <FileText size={20} className="cursor-pointer" />
          <Grid size={20} className="cursor-pointer" />
          <div className="flex cursor-pointer items-center">
            <User size={20} />
            <span className="ml-1 text-[10px]">▼</span>
          </div>
        </div>
      </div>

      <div className="relative flex items-center bg-[#333] px-2 text-white">
        {navItems.map((item) => (
          <div
            key={item.name}
            onMouseEnter={() => item.hasDropdown && setIsDropdownOpen(true)}
            onMouseLeave={() => item.hasDropdown && setIsDropdownOpen(false)}
            onClick={() => {
              setActiveMenu(item.name);
              if (item.hasDropdown) setIsDropdownOpen(isDropdownOpen);
            }}
            className={`relative cursor-pointer px-4 py-3 text-[13px] font-medium transition-colors ${
              activeMenu === item.name ? 'bg-[#e67e22]' : 'hover:bg-[#444]'
            }`}
          >
            {item.type === 'icon' ? item.icon : item.name}
            
            {item.hasDropdown && isDropdownOpen && (
              <div className="absolute left-0 top-full z-50 w-48 border border-gray-200 bg-white text-gray-700 shadow-xl">
                <div className="py-1">
                  <div className="border-b border-gray-50 px-4 py-2 text-[13px] hover:bg-gray-100">Users</div>
                  <div className="border-b border-gray-50 px-4 py-2 text-[13px] hover:bg-gray-100">Roles</div>
                  <div className="px-4 py-2 text-[13px] hover:bg-gray-100">Employee</div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex items-start justify-between bg-[#f4f4f4] px-6 py-5">
        <div>
          <h1 className="mb-4 text-3xl font-light leading-none text-gray-700">Users</h1>
          <button className="rounded bg-[#4285f4] px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-600">
            New User
          </button>
        </div>
        
        <div className="flex items-center text-[11px] text-gray-500">
          <span>User</span>
          <ChevronRight size={12} className="mx-1" />
          <span className="font-semibold text-gray-400">List</span>
        </div>
      </div>
    </div>
  );
}

export default App;
