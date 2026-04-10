import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

export default function AboutPage() {
  const technologies = [
    { name: 'AWS Lambda', icon: Icons.Zap, desc: 'Serverless compute for API logic' },
    { name: 'DynamoDB', icon: Icons.Database, desc: 'NoSQL database for real-time data' },
    { name: 'API Gateway', icon: Icons.Globe, desc: 'RESTful API endpoints' },
    { name: 'Location Service', icon: Icons.Cloud, desc: 'Route calculation and mapping' },
    { name: 'React', icon: Icons.Code, desc: 'Modern UI framework' },
    { name: 'Three.js', icon: Icons.Shield, desc: '3D graphics and animations' },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-12 text-center"
      >
        <h1 className="text-4xl font-bold mb-4">About This Project</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          A cloud-native emergency response system built with modern technologies
          to save lives through intelligent ambulance dispatch and real-time tracking.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-8"
        >
          <h2 className="text-2xl font-bold mb-4">The Problem</h2>
          <p className="text-gray-600 leading-relaxed">
            In emergency situations, every second counts. Traditional emergency response
            systems often struggle with:
          </p>
          <ul className="mt-4 space-y-2 text-gray-600">
            <li className="flex items-start">
              <span className="text-danger-500 mr-2">•</span>
              Slow manual dispatch processes
            </li>
            <li className="flex items-start">
              <span className="text-danger-500 mr-2">•</span>
              Lack of real-time location tracking
            </li>
            <li className="flex items-start">
              <span className="text-danger-500 mr-2">•</span>
              Inefficient route planning
            </li>
            <li className="flex items-start">
              <span className="text-danger-500 mr-2">•</span>
              Limited visibility for patients
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-8"
        >
          <h2 className="text-2xl font-bold mb-4">Our Solution</h2>
          <p className="text-gray-600 leading-relaxed">
            We built an intelligent, cloud-native system that:
          </p>
          <ul className="mt-4 space-y-2 text-gray-600">
            <li className="flex items-start">
              <span className="text-primary-500 mr-2">✓</span>
              Automatically finds the nearest available ambulance
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2">✓</span>
              Calculates optimal routes using AWS Location Service
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2">✓</span>
              Provides real-time tracking with 10-second updates
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2">✓</span>
              Scales automatically with zero downtime
            </li>
          </ul>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card p-8"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Technology Stack</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {technologies.map((tech, index) => {
            const Icon = tech.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="bg-gradient-to-br from-primary-50 to-white p-6 rounded-xl border border-primary-100"
              >
                <div className="bg-primary-500 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold mb-2">{tech.name}</h3>
                <p className="text-sm text-gray-600">{tech.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="glass-card p-8"
      >
        <h2 className="text-2xl font-bold mb-4">Architecture Highlights</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-lg mb-2 text-primary-600">Cost-Optimized</h3>
            <p className="text-gray-600">
              Designed to stay within AWS Free Tier limits. Uses serverless architecture
              to minimize costs while maintaining high performance.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2 text-primary-600">Scalable</h3>
            <p className="text-gray-600">
              Automatically scales from 1 to 1000+ requests per second without
              any configuration changes.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2 text-primary-600">Reliable</h3>
            <p className="text-gray-600">
              Built on AWS infrastructure with 99.99% uptime SLA. Multi-AZ
              deployment ensures high availability.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2 text-primary-600">Secure</h3>
            <p className="text-gray-600">
              All data encrypted in transit and at rest. IAM policies ensure
              least-privilege access control.
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="glass-card p-8 text-center"
      >
        <h2 className="text-2xl font-bold mb-4">Open Source</h2>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          This project is open source and available on GitHub. Feel free to
          contribute, report issues, or use it as a learning resource.
        </p>
        <a
          href="https://github.com/yourusername/emergency-response-system"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary inline-block"
        >
          View on GitHub
        </a>
      </motion.div>
    </div>
  );
}
