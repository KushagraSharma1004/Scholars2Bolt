import { useState } from 'react';
import { Menu, X, GraduationCap } from 'lucide-react';

interface NavigationProps {
  scrolled: boolean;
}

export default function Navigation({ scrolled }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const navItems = [
    { label: 'Home', id: 'hero' },
    { label: 'About', id: 'features' },
    { label: 'Facilities', id: 'facilities' },
    { label: 'Admissions', id: 'admissions' },
    { label: 'Testimonials', id: 'testimonials' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg py-3 sm:py-4'
          : 'bg-white/5 backdrop-blur-sm py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <button
            onClick={() => scrollToSection('hero')}
            className="flex items-center space-x-2 sm:space-x-3 group"
          >
            <div
              className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl flex items-center justify-center transition-all duration-300 ${
                scrolled
                  ? 'bg-gradient-to-br from-blue-600 to-cyan-600'
                  : 'bg-white/10 backdrop-blur-sm border border-white/20 group-hover:bg-white/20'
              }`}
            >
              <GraduationCap
                className={scrolled ? 'text-white' : 'text-white'}
                size={24}
              />
            </div>
            <div className="hidden sm:block">
              <h1
                className={`text-base sm:text-lg font-bold transition-colors ${
                  scrolled ? 'text-gray-900' : 'text-white'
                }`}
              >
                Scholars
              </h1>
              <p
                className={`text-xs transition-colors ${
                  scrolled ? 'text-gray-600' : 'text-white/70'
                }`}
              >
                International School
              </p>
            </div>
          </button>

          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  scrolled
                    ? 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                    : 'text-white/90 hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-2 sm:space-x-3">
            <button
              onClick={() => scrollToSection('admissions')}
              className="hidden sm:inline-block bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg font-semibold text-sm hover:shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Apply Now
            </button>

            <button
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                scrolled
                  ? 'text-gray-900 hover:bg-gray-100'
                  : 'text-white hover:bg-white/10'
              }`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 bg-white/95 backdrop-blur-md rounded-xl shadow-lg p-4 animate-fadeIn border border-gray-100">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:text-blue-600 hover:bg-blue-50 font-medium transition-colors rounded-lg"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('admissions')}
              className="w-full mt-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-4 py-2.5 rounded-lg font-semibold text-sm hover:shadow-lg transition-all"
            >
              Apply Now
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
