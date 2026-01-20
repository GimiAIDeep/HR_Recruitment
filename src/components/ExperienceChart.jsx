import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';

const ExperienceChart = ({ applicants }) => {
  // Categorize experience
  const experienceData = [
    { range: '0-2 years', count: applicants.filter(a => (a.experience || 0) <= 2).length },
    { range: '2-5 years', count: applicants.filter(a => (a.experience || 0) > 2 && (a.experience || 0) <= 5).length },
    { range: '5-10 years', count: applicants.filter(a => (a.experience || 0) > 5 && (a.experience || 0) <= 10).length },
    { range: '10+ years', count: applicants.filter(a => (a.experience || 0) > 10).length },
  ];

  const averageExperience = applicants.length > 0
    ? (applicants.reduce((sum, a) => sum + (a.experience || 0), 0) / applicants.length).toFixed(1)
    : 0;

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="card"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">Experience Distribution</h3>
          <p className="text-gray-600 dark:text-gray-400">Years of experience among applicants</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{averageExperience} yrs</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Avg Experience</p>
          </div>
          <div className="p-2 rounded-xl bg-gradient-to-r from-primary-500 to-secondary-500">
            <Briefcase className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>

      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={experienceData}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="range" 
              stroke="#6b7280"
              tick={{ fill: '#6b7280' }}
            />
            <YAxis 
              stroke="#6b7280"
              tick={{ fill: '#6b7280' }}
            />
            <Tooltip 
              formatter={(value) => [`${value} applicants`, 'Count']}
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '0.75rem',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
              }}
            />
            <Bar 
              dataKey="count" 
              fill="url(#colorGradient)"
              radius={[8, 8, 0, 0]}
            />
            <defs>
              <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.8} />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {experienceData.map((item, index) => (
          <div
            key={item.range}
            className="p-4 rounded-xl bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 border border-gray-200 dark:border-gray-700"
          >
            <p className="text-sm text-gray-600 dark:text-gray-400">{item.range}</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{item.count}</p>
            <p className="text-sm text-green-600 dark:text-green-400">
              {applicants.length > 0 ? ((item.count / applicants.length) * 100).toFixed(1) : 0}%
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default ExperienceChart;