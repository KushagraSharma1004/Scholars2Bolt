import { Calendar, Phone, Mail, MapPin, FileText, CreditCard, Download } from 'lucide-react';

export default function Admissions() {
  const onlineServices = [
    {
      icon: CreditCard,
      title: 'Fee Payment',
      description: 'Secure online fee payment',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Download,
      title: 'TC Download',
      description: 'Transfer certificates',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: FileText,
      title: 'Results',
      description: 'Student results & records',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  return (
    <section id="admissions" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-block bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-4 sm:px-6 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold mb-3 sm:mb-4">
            ADMISSIONS NOW OPEN
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 md:mb-4 leading-tight">
            Admissions <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">2025-26</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Join our community of learners and start your journey toward excellence
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mb-12 md:mb-16">
          <div className="bg-white rounded-xl md:rounded-2xl p-6 sm:p-8 md:p-10 border border-gray-100 shadow-md">
            <div className="flex items-center gap-3 mb-6 sm:mb-8">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                <Calendar className="text-white" size={24} />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900">Admission Process</h3>
            </div>
            <div className="space-y-4 sm:space-y-6">
              <div>
                <h4 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">Classes Available</h4>
                <p className="text-gray-600 text-sm sm:text-base">Nursery to Class 12th (CBSE)</p>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">How to Apply</h4>
                <ol className="list-decimal list-inside text-gray-600 space-y-1 sm:space-y-2 text-xs sm:text-sm">
                  <li>Fill the admission form</li>
                  <li>Submit documents</li>
                  <li>Attend interaction</li>
                  <li>Complete enrollment</li>
                </ol>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">Required Documents</h4>
                <ul className="list-disc list-inside text-gray-600 space-y-1 text-xs sm:text-sm">
                  <li>Birth certificate</li>
                  <li>Transfer certificate</li>
                  <li>Photographs</li>
                  <li>Address proof</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 via-cyan-600 to-teal-600 rounded-xl md:rounded-2xl p-6 sm:p-8 md:p-10 text-white shadow-lg">
            <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Get in Touch</h3>
            <div className="space-y-4 sm:space-y-5 mb-6 sm:mb-8">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-9 h-9 sm:w-10 sm:h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-white" size={18} />
                </div>
                <div>
                  <p className="font-semibold text-xs sm:text-sm mb-0.5">Address</p>
                  <p className="text-white/90 text-xs sm:text-sm">Jhotwara, Jaipur, Rajasthan</p>
                </div>
              </div>
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-9 h-9 sm:w-10 sm:h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="text-white" size={18} />
                </div>
                <div>
                  <p className="font-semibold text-xs sm:text-sm mb-0.5">Phone</p>
                  <p className="text-white/90 text-xs sm:text-sm">+91-XXXX-XXXXXX</p>
                </div>
              </div>
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-9 h-9 sm:w-10 sm:h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="text-white" size={18} />
                </div>
                <div>
                  <p className="font-semibold text-xs sm:text-sm mb-0.5">Email</p>
                  <p className="text-white/90 text-xs sm:text-sm break-all">info@scholarsintschool.com</p>
                </div>
              </div>
            </div>
            <button className="w-full bg-white text-blue-600 px-6 py-2.5 sm:py-3 rounded-lg font-bold text-sm sm:text-base hover:shadow-xl transform hover:scale-105 transition-all duration-300">
              Schedule a Visit
            </button>
          </div>
        </div>

        <div>
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 md:mb-8 text-center">Online Services</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {onlineServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="group bg-white rounded-xl md:rounded-2xl p-6 sm:p-8 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 border border-gray-100 cursor-pointer text-center"
                >
                  <div className={`w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br ${service.color} rounded-lg sm:rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 mx-auto`}>
                    <Icon className="text-white" size={28} />
                  </div>
                  <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-1 sm:mb-2">{service.title}</h4>
                  <p className="text-gray-600 text-xs sm:text-sm">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
