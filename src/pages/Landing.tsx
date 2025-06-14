import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, Zap, Shield, Map, Users, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const Landing = () => {
  const features = [
    {
      icon: <Zap className="h-8 w-8 text-yellow-400" />,
      title: 'Real-time Power Updates',
      description: 'Track power outages and restoration across Abuja in real-time'
    },
    {
      icon: <Shield className="h-8 w-8 text-green-400" />,
      title: 'Safety Alerts',
      description: 'Stay informed about safety incidents and commute conditions'
    },
    {
      icon: <Map className="h-8 w-8 text-blue-400" />,
      title: 'Interactive Maps',
      description: 'Visual representation of power and safety data across the city'
    },
    {
      icon: <Users className="h-8 w-8 text-purple-400" />,
      title: 'Community Reports',
      description: 'Submit and view reports from fellow Abuja residents'
    }
  ];

  const testimonials = [
    {
      name: 'Amina K.',
      location: 'Wuse District',
      text: 'LiveEasy has made planning my day so much easier. I always know when to expect power.',
      rating: 5
    },
    {
      name: 'David O.',
      location: 'Garki Area',
      text: 'The safety alerts have helped me avoid dangerous areas during my commute.',
      rating: 5
    },
    {
      name: 'Sarah M.',
      location: 'Maitama',
      text: 'Finally, a reliable source for real-time information about Abuja!',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Header */}
      <header className="px-4 lg:px-8 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-400 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:rotate-3">
              <span className="text-lg font-bold text-gray-900">LE</span>
            </div>
            <span className="font-semibold text-xl transition-colors duration-200 group-hover:text-green-400">LiveEasy.ng</span>
          </div>
          
          <Link to="/app">
            <Button className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition-all duration-200 hover:scale-105">
              Open App
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="px-4 lg:px-8 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl lg:text-6xl xl:text-7xl font-bold mb-6 bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 bg-clip-text text-transparent animate-fade-in">
            Live Easy in Abuja
          </h1>
          <p className="text-xl lg:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Real-time intelligence for smart living. Track power, safety, traffic, and community updates across Nigeria's capital.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <Link to="/app">
              <Button size="lg" className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 text-lg rounded-lg transition-all duration-200 hover:scale-105">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button asChild variant="outline" size="lg" className="border-gray-600 text-gray-300 bg-transparent hover:bg-gray-700 hover:text-white px-8 py-4 text-lg rounded-lg transition-all duration-200 hover:scale-105">
              <a href="#features">Learn More</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-4 lg:px-8 py-16 bg-gray-800/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            Everything You Need
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="bg-gray-800/50 border-gray-700 p-6 hover:bg-gray-800/70 transition-all duration-300 hover:scale-105 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-white">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Showcase Section */}
      <section className="px-4 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <img 
              src="https://images.unsplash.com/photo-1531297484001-80022131f5a1" 
              alt="Clean and modern technology setup"
              className="rounded-xl shadow-2xl shadow-green-400/20"
            />
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              Clarity in Complexity
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              We distill vast amounts of city data into simple, actionable insights. LiveEasy's clean interface helps you navigate your day with confidence, free from information overload.
            </p>
            <Link to="/app">
              <Button className="bg-blue-500 hover:bg-blue-600 text-white transition-all duration-200 hover:scale-105 px-6 py-3">
                See it in Action
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-4 lg:px-8 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="animate-fade-in">
              <div className="text-4xl lg:text-5xl font-bold text-green-400 mb-2">24/7</div>
              <div className="text-gray-300">Real-time Monitoring</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="text-4xl lg:text-5xl font-bold text-blue-400 mb-2">1000+</div>
              <div className="text-gray-300">Daily Active Users</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <div className="text-4xl lg:text-5xl font-bold text-purple-400 mb-2">99.9%</div>
              <div className="text-gray-300">Uptime Reliability</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="px-4 lg:px-8 py-16 bg-gray-800/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            What People Say
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={index} 
                className="bg-gray-800/50 border-gray-700 p-6 hover:bg-gray-800/70 transition-all duration-300 hover:scale-105 animate-fade-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4 italic">"{testimonial.text}"</p>
                <div>
                  <div className="font-semibold text-white">{testimonial.name}</div>
                  <div className="text-sm text-gray-400">{testimonial.location}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Second Visual Showcase */}
      <section className="px-4 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in md:order-last">
            <img 
              src="https://images.unsplash.com/photo-1493397212122-2b85dda8106b" 
              alt="Modern architecture representing Abuja's growth"
              className="rounded-xl shadow-2xl shadow-blue-400/20"
            />
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              Built for Community
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              LiveEasy is more than an app; it's a community platform. Share updates, report issues, and help make Abuja a better, smarter city for everyone.
            </p>
            <Link to="/app">
              <Button className="bg-green-500 hover:bg-green-600 text-white transition-all duration-200 hover:scale-105 px-6 py-3">
                Join the Community
                <Users className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            Ready to Live Easy?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of Abuja residents who are already living smarter with real-time city intelligence.
          </p>
          
          <Link to="/app">
            <Button size="lg" className="bg-green-500 hover:bg-green-600 text-white px-12 py-4 text-xl rounded-lg transition-all duration-200 hover:scale-105">
              Start Using LiveEasy Now
              <ArrowRight className="ml-2 h-6 w-6" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 lg:px-8 py-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>&copy; 2024 LiveEasy.ng. Making Abuja living easier, one update at a time.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
