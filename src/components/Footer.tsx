import React from 'react';
import { Heart } from 'lucide-react';

interface FooterProps {
  className?: string;
}

const Footer: React.FC<FooterProps> = ({ className = '' }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`bg-white border-t border-gray-200 ${className}`}>
      <div className="px-8 py-4">
        <div className="flex items-center justify-between text-sm text-gray-600">
          {/* Left: Copyright */}
          <div className="flex items-center">
            <span>© {currentYear} XLByte. All rights reserved.</span>
          </div>

          {/* Center: Made with love */}
          <div className="hidden md:flex items-center">
            <span className='mr-1'>Made</span>
            {/* <Heart className="w-4 h-4 text-red-500 mx-1 fill-current" /> */}
            <span>for better data management</span>
          </div>

          {/* Right: Version */}
          <div className="flex items-center space-x-4">
            <span className="text-xs bg-gray-100 px-2 py-1 rounded">
              v1.0.0
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;