import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react'; // hamburger + close icons
import img from "../images/connection_security_ids.png";

const Header: React.FC = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Student Registration', path: '/student-registration' },
    { name: 'Company Registration', path: '/company-requirements' },
    { name: 'Contact Us', path: '/contact' },
  ];

  return (
    <header className="bg-white shadow-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo / Brand */}
          <Link to="/" className="flex items-center space-x-3">
            <img
              src={img}
              alt="Udyoga Mela Logo"
              className="h-12 w-12 object-contain"
            />
            <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900">
              Udyoga Mela
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`
                  relative px-4 py-2 rounded-xl text-lg font-medium transition-all duration-300
                  ${
                    location.pathname === item.path
                      ? 'text-white bg-blue-600 shadow-md'
                      : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
                  }
                  after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] 
                  after:bg-blue-600 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300
                `}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-md">
          <nav className="flex flex-col space-y-2 px-6 py-4">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)} // close after click
                className={`
                  px-4 py-3 rounded-lg text-base font-medium transition-all duration-300
                  ${
                    location.pathname === item.path
                      ? 'text-white bg-blue-600 shadow'
                      : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
                  }
                `}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
