import { Target, Heart, Lightbulb, TrendingUp } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Target,
      title: 'Quality Education',
      description: 'Comprehensive CBSE curriculum for academic excellence',
      color: 'from-blue-500 to-cyan-500',
      image: 'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Heart,
      title: 'Nurturing Environment',
      description: 'Safe, supportive atmosphere for every student',
      color: 'from-teal-500 to-green-500',
      image: 'https://images.pexels.com/photos/8100202/pexels-photo-8100202.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Lightbulb,
      title: 'Innovative Learning',
      description: 'Modern tech-integrated teaching methods',
      color: 'from-purple-500 to-pink-500',
      image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: TrendingUp,
      title: 'Character Building',
      description: 'Discipline, values, and leadership skills',
      color: 'from-orange-500 to-amber-500',
      image: 'https://images.pexels.com/photos/8197600/pexels-photo-8197600.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
  ];

  return (
    <section id="features" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 md:mb-4 leading-tight">
            Why Choose <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Scholars</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We provide exceptional educational experience that prepares students for success in a dynamic world
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 md:mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative bg-white rounded-xl md:rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 flex flex-col"
              >
                <div className="relative h-32 sm:h-40 overflow-hidden bg-gray-200">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>
                </div>
                <div className="p-4 sm:p-6 flex-1 flex flex-col">
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br ${feature.color} rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed flex-1">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12 items-center bg-white rounded-2xl md:rounded-3xl p-6 sm:p-8 md:p-12 shadow-lg border border-gray-100">
          <div className="order-2 lg:order-1">
            <div
              className="w-full h-64 sm:h-80 rounded-xl md:rounded-2xl overflow-hidden shadow-lg"
              style={{
                backgroundImage:
                  'url("https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=600")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            ></div>
          </div>
          <div className="order-1 lg:order-2">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-6">Our Mission</h3>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed mb-3 md:mb-4">
              To provide quality education in a nurturing environment that empowers students to become confident, responsible, and compassionate global citizens.
            </p>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed mb-6 md:mb-8">
              We foster intellectual curiosity, critical thinking, and a lifelong love of learning while instilling strong moral values and discipline.
            </p>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg sm:rounded-xl p-4">
                <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-1">
                  11+
                </div>
                <p className="text-gray-600 text-xs sm:text-sm font-medium">Specialized Labs</p>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg sm:rounded-xl p-4">
                <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-1">
                  9+
                </div>
                <p className="text-gray-600 text-xs sm:text-sm font-medium">Activity Clubs</p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg sm:rounded-xl p-4">
                <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-1">
                  60+
                </div>
                <p className="text-gray-600 text-xs sm:text-sm font-medium">Smart Classes</p>
              </div>
              <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg sm:rounded-xl p-4">
                <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent mb-1">
                  16:1
                </div>
                <p className="text-gray-600 text-xs sm:text-sm font-medium">Student Ratio</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
