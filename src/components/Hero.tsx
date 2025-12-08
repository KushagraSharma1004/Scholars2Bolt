import { ArrowRight, Award, Users, BookOpen } from 'lucide-react';

export default function Hero() {
  const scrollToAdmissions = () => {
    const element = document.getElementById('admissions');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url("https://images.pexels.com/photos/159751/library-reading-room-books-student-159751.jpeg?auto=compress&cs=tinysrgb&w=1600")',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/90 to-blue-900/85"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 md:py-32">
        <div className="animate-fadeIn text-center md:text-left md:max-w-2xl">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 md:mb-6 leading-tight">
            Excellence in <span className="block bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">Education</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-200 mb-6 md:mb-8 leading-relaxed max-w-2xl">
            CBSE affiliated institution providing holistic education from Nursery to Class 12th, nurturing young minds to achieve their fullest potential in Jaipur.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-12 md:mb-16">
            <button
              onClick={scrollToAdmissions}
              className="group bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold text-sm sm:text-base hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center sm:justify-start gap-2"
            >
              Admissions 2025-26
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </button>
            <button
              onClick={() => document.getElementById('facilities')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white/10 backdrop-blur-sm text-white border-2 border-white/80 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold text-sm sm:text-base hover:bg-white/20 transform hover:scale-105 transition-all duration-300"
            >
              Explore Campus
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 md:max-w-2xl">
            <div className="bg-white/5 backdrop-blur-md rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-white/10 hover:bg-white/10 transition-all duration-300">
              <div className="w-10 h-10 sm:w-14 sm:h-14 bg-white/20 rounded-lg sm:rounded-full flex items-center justify-center mb-2 sm:mb-4">
                <Award className="text-blue-400" size={24} />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-1 sm:mb-2">CBSE Affiliated</h3>
              <p className="text-white/70 text-xs sm:text-sm">National standards</p>
            </div>
            <div className="bg-white/5 backdrop-blur-md rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-white/10 hover:bg-white/10 transition-all duration-300">
              <div className="w-10 h-10 sm:w-14 sm:h-14 bg-white/20 rounded-lg sm:rounded-full flex items-center justify-center mb-2 sm:mb-4">
                <Users className="text-cyan-400" size={24} />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-1 sm:mb-2">16:1 Ratio</h3>
              <p className="text-white/70 text-xs sm:text-sm">Personalized attention</p>
            </div>
            <div className="bg-white/5 backdrop-blur-md rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-white/10 hover:bg-white/10 transition-all duration-300">
              <div className="w-10 h-10 sm:w-14 sm:h-14 bg-white/20 rounded-lg sm:rounded-full flex items-center justify-center mb-2 sm:mb-4">
                <BookOpen className="text-teal-400" size={24} />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-1 sm:mb-2">60+ Smart Classes</h3>
              <p className="text-white/70 text-xs sm:text-sm">Tech-enabled learning</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg
          className="w-full h-16 sm:h-24"
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path d="M0,120 Q360,60 720,80 T1440,120 L1440,120 L0,120 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
