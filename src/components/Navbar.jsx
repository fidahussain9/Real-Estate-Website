import { useState } from 'react';
import { Menu, X, Home } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/70 backdrop-blur-md border-b border-gray-100 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2 cursor-pointer">
            <Home className="text-accent" size={32} />
            <span className="text-2xl font-bold text-primary tracking-tight">LuxeEstate</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-700 hover:text-accent font-medium transition-colors">Home</a>
            <a href="#properties" className="text-gray-700 hover:text-accent font-medium transition-colors">Properties</a>
            <a href="#contact" className="text-gray-700 hover:text-accent font-medium transition-colors">Contact</a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg absolute w-full">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#home" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700 hover:text-accent font-medium">Home</a>
            <a href="#properties" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700 hover:text-accent font-medium">Properties</a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700 hover:text-accent font-medium">Contact</a>
          </div>
        </div>
      )}
    </nav>
  );
}