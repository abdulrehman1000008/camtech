import React, { useEffect, useRef } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';
import { useSidebarStore, useSidebarOpen, useSidebarMobile, useCloseSidebar, useSetMobile } from '../stores/sidebarStore';

const AppLayout: React.FC = () => {
  const isOpen = useSidebarOpen();
  const isMobile = useSidebarMobile();
  const closeSidebar = useCloseSidebar();
  const setMobile = useSetMobile();
  const overlayRef = useRef<HTMLDivElement>(null);

  // Handle responsive behavior
  const handleResizeRef = useRef<() => void>();
  
  useEffect(() => {
    handleResizeRef.current = () => {
      const mobile = window.innerWidth < 1024; // lg breakpoint
      setMobile(mobile);
    };

    // Initial check
    handleResizeRef.current();
    
    // Add event listener
    window.addEventListener('resize', handleResizeRef.current);
    
    // Cleanup
    return () => window.removeEventListener('resize', handleResizeRef.current!);
  }, [setMobile]);

  // Handle outside click on mobile
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isMobile && isOpen && overlayRef.current && !overlayRef.current.contains(event.target as Node)) {
        closeSidebar();
      }
    };

    if (isMobile && isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isMobile, isOpen, closeSidebar]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <Header className="fixed top-0 left-0 right-0 z-40" />
      
      {/* Mobile Overlay */}
      {isMobile && isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-30 pt-16" onClick={closeSidebar} />
      )}
      
      {/* Main Content Area */}
      <div className="flex flex-1 pt-16"> {/* pt-16 to account for fixed header */}
        {/* Sidebar */}
        <div ref={overlayRef}>
          <Sidebar />
        </div>
        
        {/* Main Content */}
        <main className={`flex-1 flex flex-col transition-all duration-300 ease-in-out ${
          isMobile 
            ? 'ml-0' 
            : isOpen 
              ? 'ml-64' 
              : 'ml-0'
        }`}>
          <div className="flex-1 p-8">
            <Outlet />
          </div>
          
          {/* Footer */}
          <Footer />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;