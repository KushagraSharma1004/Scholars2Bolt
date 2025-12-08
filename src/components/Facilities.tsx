import { Microscope, Computer, Palette, Music, Trophy, Library, Globe, Beaker } from 'lucide-react';

export default function Facilities() {
  const facilities = [
    {
      icon: Microscope,
      title: 'Science Labs',
      description: 'State-of-the-art physics, chemistry, biology laboratories',
      color: 'from-blue-500 to-cyan-500',
      image: 'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=500',
    },
    {
      icon: Computer,
      title: 'Computer Labs',
      description: 'Latest technology and professional software',
      color: 'from-pink-500 to-rose-500',
      image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=500',
    },
    {
      icon: Library,
      title: 'Library',
      description: 'Thousands of books and digital resources',
      color: 'from-orange-500 to-amber-500',
      image: 'https://images.pexels.com/photos/159751/library-reading-room-books-student-159751.jpeg?auto=compress&cs=tinysrgb&w=500',
    },
    {
      icon: Trophy,
      title: 'Sports Facilities',
      description: 'Indoor and outdoor sports grounds',
      color: 'from-green-500 to-emerald-500',
      image: 'https://images.pexels.com/photos/46798/the-ball-stadion-football-arena-46798.jpeg?auto=compress&cs=tinysrgb&w=500',
    },
    {
      icon: Palette,
      title: 'Art & Craft',
      description: 'Creative spaces for artistic development',
      color: 'from-purple-500 to-pink-500',
      image: 'https://images.pexels.com/photos/3808017/pexels-photo-3808017.jpeg?auto=compress&cs=tinysrgb&w=500',
    },
    {
      icon: Music,
      title: 'Music Room',
      description: 'Instrumental and vocal training',
      color: 'from-cyan-500 to-blue-500',
      image: 'https://images.pexels.com/photos/3704896/pexels-photo-3704896.jpeg?auto=compress&cs=tinysrgb&w=500',
    },
    {
      icon: Globe,
      title: 'Language Lab',
      description: 'Advanced multimedia language learning',
      color: 'from-rose-500 to-orange-500',
      image: 'https://images.pexels.com/photos/4551831/pexels-photo-4551831.jpeg?auto=compress&cs=tinysrgb&w=500',
    },
    {
      icon: Beaker,
      title: 'Math Lab',
      description: 'Interactive hands-on learning spaces',
      color: 'from-emerald-500 to-green-500',
      image: 'https://images.pexels.com/photos/3587620/pexels-photo-3587620.jpeg?auto=compress&cs=tinysrgb&w=500',
    },
  ];

  const clubs = [
    'Dance Club',
    'Drama Club',
    'Quiz Club',
    'Debate Club',
    'Science Club',
    'Math Club',
    'Art Club',
    'Music Club',
    'Sports Club',
  ];

  return (
    <section id="facilities" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 md:mb-4 leading-tight">
            World-Class <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Facilities</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Modern campus equipped to provide the best learning environment
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6 mb-12 md:mb-16">
          {facilities.map((facility, index) => {
            const Icon = facility.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-xl md:rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 border border-gray-100 flex flex-col"
              >
                <div className="relative h-24 sm:h-28 overflow-hidden bg-gray-200">
                  <img
                    src={facility.image}
                    alt={facility.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${facility.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>
                </div>
                <div className="p-3 sm:p-4 flex-1 flex flex-col">
                  <div className={`w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br ${facility.color} rounded-lg flex items-center justify-center mb-2 sm:mb-3`}>
                    <Icon className="text-white" size={18} />
                  </div>
                  <h3 className="text-sm sm:text-base md:text-lg font-bold text-gray-900 mb-1">{facility.title}</h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed flex-1">{facility.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-br from-blue-600 via-cyan-600 to-teal-600 rounded-xl md:rounded-3xl p-6 sm:p-8 md:p-12 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12 items-center">
            <div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6">Activity Clubs</h3>
              <p className="text-sm sm:text-base md:text-lg text-white/90 mb-6 md:mb-8 leading-relaxed">
                Wide range of clubs to explore interests, develop skills, and build lasting friendships.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                {clubs.map((club, index) => (
                  <div
                    key={index}
                    className="bg-white/10 backdrop-blur-sm rounded-lg px-3 sm:px-4 py-2 sm:py-3 border border-white/20 hover:bg-white/20 transition-all duration-200 text-center"
                  >
                    <p className="font-medium text-white text-xs sm:text-sm">{club}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="bg-white/10 backdrop-blur-md rounded-lg sm:rounded-2xl p-4 sm:p-6 md:p-8 border border-white/20 text-center hover:bg-white/15 transition-all duration-300">
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold mb-1 sm:mb-2">60+</div>
                <p className="text-white/90 font-medium text-xs sm:text-sm">Smart Classrooms</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-lg sm:rounded-2xl p-4 sm:p-6 md:p-8 border border-white/20 text-center hover:bg-white/15 transition-all duration-300">
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold mb-1 sm:mb-2">11</div>
                <p className="text-white/90 font-medium text-xs sm:text-sm">Specialized Labs</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-lg sm:rounded-2xl p-4 sm:p-6 md:p-8 border border-white/20 text-center hover:bg-white/15 transition-all duration-300">
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold mb-1 sm:mb-2">9+</div>
                <p className="text-white/90 font-medium text-xs sm:text-sm">Activity Clubs</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-lg sm:rounded-2xl p-4 sm:p-6 md:p-8 border border-white/20 text-center hover:bg-white/15 transition-all duration-300">
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold mb-1 sm:mb-2">100%</div>
                <p className="text-white/90 font-medium text-xs sm:text-sm">Wifi Campus</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
