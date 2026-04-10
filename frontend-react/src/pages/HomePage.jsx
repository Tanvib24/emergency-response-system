import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import AmbulanceScene from '../components/AmbulanceScene';

export default function HomePage() {
  const features = [
    {
      icon: Icons.MapPin,
      title: 'Real-time Location',
      description: 'GPS-based ambulance tracking with live updates every 10 seconds'
    },
    {
      icon: Icons.Activity,
      title: 'Smart Routing',
      description: 'AWS Location Service calculates the fastest route to you'
    },
    {
      icon: Icons.Clock,
      title: 'Instant Response',
      description: 'Average response time under 8 minutes in urban areas'
    },
    {
      icon: Icons.Shield,
      title: 'Secure & Private',
      description: 'Your data is encrypted and stored securely on AWS'
    },
    {
      icon: Icons.Zap,
      title: 'Lightning Fast',
      description: 'Serverless architecture ensures zero downtime'
    },
    {
      icon: Icons.Ambulance,
      title: 'Fleet Management',
      description: 'Track multiple ambulances and optimize dispatch'
    }
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-12 text-center"
      >
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <AmbulanceScene />
        </motion.div>

        <h1 className="text-5xl font-bold mt-8 bg-gradient-to-r from-primary-600 to-danger-500 bg-clip-text text-transparent">
          Emergency Response System
        </h1>
        <p className="text-xl text-gray-600 mt-4 max-w-2xl mx-auto">
          Get help when you need it most. Our AI-powered system finds and dispatches
          the nearest ambulance in seconds.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Link to="/emergency" className="btn-danger text-lg px-8 py-4">
            <Icons.Ambulance className="inline w-6 h-6 mr-2" />
            Request Emergency
          </Link>
          <Link
            to="/dashboard"
            className="btn-primary text-lg px-8 py-4"
          >
            View Dashboard
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-8 mt-12 max-w-2xl mx-auto">
          <div>
            <div className="text-4xl font-bold text-primary-600">24/7</div>
            <div className="text-sm text-gray-600">Available</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary-600">&lt;8min</div>
            <div className="text-sm text-gray-600">Avg Response</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary-600">100%</div>
            <div className="text-sm text-gray-600">Success Rate</div>
          </div>
        </div>
      </motion.div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 hover:shadow-2xl transition-shadow"
            >
              <div className="bg-gradient-to-r from-primary-500 to-primary-600 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </motion.div>
          );
        })}
      </div>

      {/* How It Works */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="glass-card p-8"
      >
        <h2 className="text-3xl font-bold text-center mb-8">How It Works</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { step: '1', title: 'Request', desc: 'Click emergency button' },
            { step: '2', title: 'Locate', desc: 'System finds nearest ambulance' },
            { step: '3', title: 'Dispatch', desc: 'Ambulance is sent to you' },
            { step: '4', title: 'Track', desc: 'Monitor arrival in real-time' }
          ].map((item, i) => (
            <div key={i} className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                {item.step}
              </div>
              <h4 className="font-semibold mb-2">{item.title}</h4>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
