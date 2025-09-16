import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  Database, 
  Upload, 
  Download, 
  CreditCard,
  // Settings, // Commented out as requested
  PanelLeftClose // Added icon for the toggle button
} from 'lucide-react';
// Import the toggle function hook from your store
import { 
    useSidebarOpen, 
    useSidebarMobile, 
    useCloseSidebar, 
    useToggleSidebar 
} from '../stores/sidebarStore';

const navigationItems = [
  { path: '/dashboard', label: 'Dashboard', icon: Home },
  { path: '/masters', label: 'Masters', icon: Database },
  { path: '/inputs', label: 'Inputs', icon: Upload },
  { path: '/outputs', label: 'Outputs', icon: Download },
  { path: '/billing-details', label: 'Billing Details', icon: CreditCard },
  // { path: '/settings', label: 'Settings', icon: Settings },
];

const Sidebar: React.FC = () => {
  const isOpen = useSidebarOpen();
  const isMobile = useSidebarMobile();
  const closeSidebar = useCloseSidebar();
  // Get the toggle function from the store
  const toggleSidebar = useToggleSidebar(); 

  const handleNavClick = () => {
    if (isMobile) {
      closeSidebar();
    }
  };

  return (
    <div className={`fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 z-50 transition-transform duration-300 ease-in-out ${
      isOpen ? 'translate-x-0' : '-translate-x-full'
    } ${
      isMobile ? 'shadow-2xl' : 'shadow-sm'
    }`}>
      {/* Restructured for better alignment and a dedicated header */}
      <div className="flex flex-col h-full">
        
        {/* Sidebar Header with Logo and Toggle Button */}
        <div className="flex items-center justify-between p-6 h-20 border-b border-gray-200">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mr-3">
              <span className="text-white font-bold text-sm">XL</span>
            </div>
            <h1 className="text-lg font-semibold text-gray-900">XLByte</h1>
          </div>
          
          {/* Desktop Toggle Button: Only shows on non-mobile views */}
          {!isMobile && (
            <button 
              onClick={toggleSidebar} 
              className="p-1.5 rounded-md text-gray-500 hover:bg-gray-100 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-300"
              aria-label="Toggle sidebar"
            >
              <PanelLeftClose className="w-5 h-5" />
            </button>
          )}
        </div>
        
        {/* Navigation Links */}
        <nav className="flex-1 p-6 space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={handleNavClick}
                className={({ isActive }) =>
                  `w-full flex items-center px-4 py-3 text-left rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 border border-blue-200'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-blue-700' : 'text-gray-400'}`} />
                    <span className="font-medium">{item.label}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;