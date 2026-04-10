import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function DashboardPage() {
  // Mock data - in production, fetch from API
  const stats = [
    { label: 'Active Ambulances', value: '5', icon: Icons.Ambulance, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Requests Today', value: '23', icon: Icons.Activity, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Avg Response Time', value: '7.2 min', icon: Icons.Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'Success Rate', value: '100%', icon: Icons.TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  const responseTimeData = [
    { time: '00:00', minutes: 8.2 },
    { time: '04:00', minutes: 6.5 },
    { time: '08:00', minutes: 9.1 },
    { time: '12:00', minutes: 7.8 },
    { time: '16:00', minutes: 8.5 },
    { time: '20:00', minutes: 7.2 },
  ];

  const requestsData = [
    { day: 'Mon', requests: 18 },
    { day: 'Tue', requests: 22 },
    { day: 'Wed', requests: 19 },
    { day: 'Thu', requests: 25 },
    { day: 'Fri', requests: 23 },
    { day: 'Sat', requests: 20 },
    { day: 'Sun', requests: 16 },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6"
      >
        <h1 className="text-3xl font-bold">System Dashboard</h1>
        <p className="text-gray-600 mt-2">Real-time analytics and performance metrics</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </div>
                <div className={`${stat.bg} p-3 rounded-xl`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6"
        >
          <h2 className="text-xl font-bold mb-4">Response Time Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={responseTimeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="minutes" stroke="#667eea" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-6"
        >
          <h2 className="text-xl font-bold mb-4">Weekly Requests</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={requestsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="requests" fill="#667eea" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass-card p-6"
      >
        <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
        <div className="space-y-3">
          {[
            { time: '2 min ago', event: 'AMB-001 dispatched to emergency', status: 'active' },
            { time: '15 min ago', event: 'AMB-003 completed request REQ-789', status: 'completed' },
            { time: '32 min ago', event: 'AMB-002 dispatched to emergency', status: 'completed' },
            { time: '1 hour ago', event: 'AMB-005 completed request REQ-456', status: 'completed' },
          ].map((activity, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className={`w-2 h-2 rounded-full ${
                  activity.status === 'active' ? 'bg-green-500 animate-pulse' : 'bg-gray-400'
                }`}></div>
                <div>
                  <p className="font-medium">{activity.event}</p>
                  <p className="text-sm text-gray-500">{activity.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
