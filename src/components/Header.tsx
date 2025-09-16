import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Settings, LogOut, User, Menu } from 'lucide-react';
import { Button } from './ui/button';
import { useToggleSidebar } from '../stores/sidebarStore';

interface HeaderProps {
  className?: string;
}

const Header: React.FC<HeaderProps> = ({ className = '' }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const toggleSidebar = useToggleSidebar();

  // Map routes to display names
  const getScreenName = (pathname: string): string => {
    const routeMap: Record<string, string> = {
      '/': 'Dashboard',
      '/dashboard': 'Dashboard',
      '/masters': 'Masters',
      '/inputs': 'Inputs',
      '/outputs': 'Outputs',
      '/billing-details': 'Billing Details',
      // '/settings': 'Settings'
    };
    
    return routeMap[pathname] || 'Dashboard';
  };

  const handleSettingsClick = () => {
    navigate('/settings');
  };

  const handleLogoutClick = () => {
    // Add logout logic here
    console.log('Logout clicked');
  };

  const currentScreenName = getScreenName(location.pathname);

  return (
    <header className={`bg-white border-b border-gray-200 shadow-sm ${className}`}>
      <div className="flex items-center justify-between px-8 py-4">
        {/* Left: Hamburger Menu + Logo */}
        <div className="flex items-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleSidebar}
            className="mr-3 p-2 hover:bg-gray-100 rounded-md transition-colors duration-200"
            aria-label="Toggle sidebar"
          >
            <Menu className="w-5 h-5 text-gray-600" />
          </Button>
          <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mr-3">
            <span className="text-white font-bold text-lg">XL</span>
          </div>
          <h1 className="text-xl font-bold text-gray-900 hidden sm:block">XLByte</h1>
        </div>

        {/* Center: Current Screen Name */}
        <div className="flex-1 flex justify-center">
          <h2 className="text-lg font-semibold text-gray-700 hidden md:block">{currentScreenName}</h2>
        </div>

        {/* --- FIX START: Correctly wrap the right-side elements --- */}
        <div className="flex items-center space-x-4">
          {/* The Settings button and separator are commented out.
            The original error was an orphaned </div> tag from this commented block.
          
            <Button
              variant="ghost"
              size="sm"
              onClick={handleSettingsClick}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 p-2"
              title="Settings"
            >
              <Settings className="w-4 h-4" />
              <span className="hidden lg:inline">Settings</span>
            </Button>
            
            <div className="w-px h-6 bg-gray-300 hidden sm:block" />
          */}
          
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogoutClick}
            className="flex items-center gap-2 text-gray-600 hover:text-red-600 p-2"
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden lg:inline">Logout</span>
          </Button>
          
          {/* User Avatar */}
          <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-gray-600" />
          </div>
        </div>
        {/* --- FIX END --- */}
      </div>
    </header>
  );
};

export default Header;