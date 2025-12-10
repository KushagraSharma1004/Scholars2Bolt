import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 md:mb-4 leading-tight">
            Get in <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Reach out through any channel below
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          <div className="space-y-4 sm:space-y-6">
            {[
              {
                icon: MapPin,
                title: 'Visit Us',
                content: 'Jhotwara, Jaipur\nRajasthan, India',
                color: 'from-blue-600 to-cyan-600',
              },
              {
                icon: Phone,
                title: 'Call Us',
                content: '+91-XXXX-XXXXXX\n+91-XXXX-XXXXXX',
                color: 'from-cyan-600 to-teal-600',
              },
              {
                icon: Mail,
                title: 'Email Us',
                content: 'info@scholarsintschool.com',
                color: 'from-teal-600 to-green-600',
              },
              {
                icon: Clock,
                title: 'Office Hours',
                content: 'Mon-Fri: 8 AM - 4 PM\nSat: 8 AM - 1 PM',
                color: 'from-green-600 to-emerald-600',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-lg md:rounded-xl p-5 sm:p-6 md:p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br ${item.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <Icon className="text-white" size={20} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-gray-900 text-base sm:text-lg mb-1">{item.title}</h3>
                      <p className="text-gray-600 text-xs sm:text-sm whitespace-pre-line">{item.content}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-gradient-to-br from-blue-600 via-cyan-600 to-teal-600 rounded-lg md:rounded-2xl p-6 sm:p-8 md:p-10 text-white shadow-lg h-full flex flex-col justify-between">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">Connect</h3>
              <p className="text-sm sm:text-base text-white/90 mb-4 sm:mb-6 leading-relaxed">
                Follow us for latest updates, events, and achievements
              </p>

              <div className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
                {[
                  { icon: Facebook, name: 'Facebook', handle: '@scholarsintschool', color: 'text-blue-600' },
                  { icon: Instagram, name: 'Instagram', handle: '@scholarsintschool', color: 'text-pink-600' },
                  { icon: Youtube, name: 'YouTube', handle: 'Scholars International', color: 'text-red-600' },
                ].map((social, idx) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={idx}
                      href="#"
                      className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 border border-white/20 hover:bg-white/20 transition-all duration-200"
                    >
                      <div className="w-8 h-8 sm:w-9 sm:h-9 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className={social.color} size={18} />
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-sm">{social.name}</p>
                        <p className="text-xs text-white/80 truncate">{social.handle}</p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 sm:p-5 border border-white/20">
              <h4 className="font-bold text-base sm:text-lg mb-2">Campus Tour</h4>
              <p className="text-white/90 text-xs sm:text-sm mb-3">
                Visit and explore our facilities
              </p>
              <button className="w-full bg-white text-blue-600 px-4 py-2 sm:py-2.5 rounded-lg font-bold text-xs sm:text-sm hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                Book a Tour
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
