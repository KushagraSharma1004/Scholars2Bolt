import { GraduationCap, Facebook, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-8 md:mb-12">
          <div>
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <GraduationCap className="text-white" size={24} />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold">Scholars</h3>
                <p className="text-xs sm:text-sm text-gray-400">International School</p>
              </div>
            </div>
            <p className="text-gray-400 text-xs sm:text-sm mb-4 sm:mb-6 leading-relaxed">
              CBSE affiliated institution providing quality education Nursery to Class 12th.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Youtube].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="w-9 h-9 sm:w-10 sm:h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gradient-to-br hover:from-blue-500 hover:to-cyan-500 transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm sm:text-base font-bold mb-3 sm:mb-6">Quick Links</h4>
            <ul className="space-y-2 sm:space-y-3">
              {[
                { label: 'Home', id: 'hero' },
                { label: 'About', id: 'features' },
                { label: 'Facilities', id: 'facilities' },
                { label: 'Admissions', id: 'admissions' },
                { label: 'Contact', id: 'contact' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-gray-400 hover:text-white text-xs sm:text-sm transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm sm:text-base font-bold mb-3 sm:mb-6">Academics</h4>
            <ul className="space-y-2 sm:space-y-3 text-gray-400 text-xs sm:text-sm">
              <li>Curriculum</li>
              <li>Examination</li>
              <li>Results</li>
              <li>Syllabus</li>
              <li>Rules</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm sm:text-base font-bold mb-3 sm:mb-6">Contact</h4>
            <div className="space-y-3">
              {[
                { icon: MapPin, text: 'Jhotwara, Jaipur\nRajasthan' },
                { icon: Phone, text: '+91-XXXX-XXXXXX' },
                { icon: Mail, text: 'info@scholars.school' },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="flex items-start gap-2">
                    <Icon className="text-cyan-500 flex-shrink-0 mt-0.5" size={16} />
                    <p className="text-gray-400 text-xs sm:text-sm whitespace-pre-line">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 md:pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
            <p className="text-gray-400 text-xs sm:text-sm">
              {currentYear} Scholars International School. All rights reserved.
            </p>
            <div className="flex gap-4 sm:gap-6 text-xs sm:text-sm text-gray-400 flex-wrap justify-center">
              {['Privacy Policy', 'Terms of Service', 'CBSE Disclosure'].map((link) => (
                <a key={link} href="#" className="hover:text-white transition-colors">
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
