
import React, { useState } from 'react';
import { APP_NAME } from '../config';
import type { User } from '../types';
import { ImageGeneratorIcon, CreditsIcon, AdminDashboardIcon, UserManagementIcon, PaymentIcon, SettingsIcon, LogoutIcon } from '../components/Icons';
import ImageGenerator from './user/ImageGenerator';

// Mock user data for demonstration purposes
const mockUser: User = {
  id: 'user1',
  name: 'Demo User',
  email: 'user@example.com',
  credits: 10,
  role: 'user',
  status: 'active',
};

// This is a simplified single-file Dashboard to avoid complex routing/state management
// A real app would use a router and a global state context.

const Dashboard: React.FC = () => {
  const [currentUser] = useState<User>(mockUser);

  const navItems = [
    { name: 'Image Generator', icon: ImageGeneratorIcon, page: 'generator', role: 'user' },
    { name: 'Buy Credits', icon: CreditsIcon, page: 'credits', role: 'user' },
    // Admin routes would be added here
  ];

  const handleLogout = () => {
    // In a real app, this would clear tokens/context and redirect.
    // Here we'll just reload the page to go back to the Auth screen.
    window.location.reload();
  };

  return (
    <div className="flex h-screen bg-gray-900 text-gray-200">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 bg-gray-800 border-r border-gray-700 flex flex-col">
        <div className="h-16 flex items-center justify-center border-b border-gray-700">
          <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            {APP_NAME}
          </h1>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map(item => (
            <a
              key={item.name}
              href="#"
              className="flex items-center px-4 py-2.5 text-sm font-medium rounded-lg text-gray-300 bg-gray-900"
            >
              <item.icon className="w-6 h-6 mr-3 text-purple-400" />
              {item.name}
            </a>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-700">
           <button onClick={handleLogout} className="flex items-center w-full px-4 py-2.5 text-sm font-medium rounded-lg text-gray-300 hover:bg-gray-700 transition-colors">
              <LogoutIcon className="w-6 h-6 mr-3"/>
              Logout
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-gray-800 border-b border-gray-700 flex items-center justify-end px-6">
            <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 bg-gray-700 px-3 py-1.5 rounded-full">
                    <span className="text-yellow-400 font-bold">৳</span>
                    <span className="font-semibold">{currentUser.credits} Credits</span>
                </div>
                <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center font-bold text-white">
                        {currentUser.name.charAt(0)}
                    </div>
                    <div>
                        <p className="font-semibold text-sm">{currentUser.name}</p>
                        <p className="text-xs text-gray-400">{currentUser.email}</p>
                    </div>
                </div>
            </div>
        </header>
        
        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-gray-900">
            {/* The actual page content will be rendered here. For this demo, we embed ImageGenerator directly. */}
            <ImageGenerator />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
