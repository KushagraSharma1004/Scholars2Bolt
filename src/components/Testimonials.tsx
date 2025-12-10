import { Quote, Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Mrs. Sharma',
      role: 'Parent of Class 8',
      content:
        'Dedicated teachers and remarkable improvement in academics. The school truly focuses on overall development.',
      rating: 5,
    },
    {
      name: 'Mr. Gupta',
      role: 'Parent of Class 5',
      content:
        'Excellent infrastructure and smart classrooms. Very happy with my son\'s progress and engagement.',
      rating: 5,
    },
    {
      name: 'Mrs. Verma',
      role: 'Parent of Class 10',
      content:
        'Outstanding discipline and values. High standards while ensuring students enjoy their learning journey.',
      rating: 5,
    },
    {
      name: 'Mr. Singh',
      role: 'Parent of Nursery',
      content:
        'Safe, nurturing environment. Attentive staff and top-notch facilities. My daughter loves school daily.',
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 md:mb-4 leading-tight">
            What Parents <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Say</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Hear from our community of satisfied parents
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mb-12 md:mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-gray-50 to-white rounded-xl md:rounded-2xl p-6 sm:p-8 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 border border-gray-100 relative"
            >
              <div className="absolute top-4 sm:top-6 right-4 sm:right-6 w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote size={24} />
              </div>
              <div className="flex items-center gap-1 mb-3 sm:mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-amber-400 fill-amber-400" size={16} />
                ))}
              </div>
              <p className="text-gray-700 text-sm sm:text-base mb-4 sm:mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                  {testimonial.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <h4 className="font-bold text-gray-900 text-sm sm:text-base">{testimonial.name}</h4>
                  <p className="text-gray-600 text-xs sm:text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-blue-600 via-cyan-600 to-teal-600 rounded-xl md:rounded-3xl p-8 sm:p-10 md:p-12 text-white text-center">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4">Join Our Family</h3>
          <p className="text-sm sm:text-base md:text-lg text-white/90 mb-6 md:mb-8 max-w-2xl mx-auto leading-relaxed">
            Be part of a community that values excellence, integrity, and holistic development
          </p>
          <button
            onClick={() => document.getElementById('admissions')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white text-blue-600 px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-4 rounded-lg font-bold text-sm sm:text-base md:text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
          >
            Apply for Admission
          </button>
        </div>
      </div>
    </section>
  );
}
