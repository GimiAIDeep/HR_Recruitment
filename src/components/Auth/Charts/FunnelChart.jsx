// src/components/Charts/FunnelChart.jsx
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
  LabelList,
} from 'recharts';
import { TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const FunnelChart = ({ applicants }) => {
  const statusCounts = {
    Applied: applicants.filter(a => a.status === 'Applied').length,
    Shortlisted: applicants.filter(a => a.status === 'Shortlisted').length,
    Interview: applicants.filter(a => a.status === 'Interview').length,
    Selected: applicants.filter(a => a.status === 'Selected').length,
    Rejected: applicants.filter(a => a.status === 'Rejected').length,
  };

  const data = [
    { stage: 'Applied', count: statusCounts.Applied, color: '#3b82f6' },
    { stage: 'Shortlisted', count: statusCounts.Shortlisted, color: '#10b981' },
    { stage: 'Interview', count: statusCounts.Interview, color: '#f59e0b' },
    { stage: 'Selected', count: statusCounts.Selected, color: '#8b5cf6' },
    { stage: 'Rejected', count: statusCounts.Rejected, color: '#ef4444' },
  ];

  const conversionRates = [
    {
      from: 'Applied',
      to: 'Shortlisted',
      rate: statusCounts.Applied > 0 ? ((statusCounts.Shortlisted / statusCounts.Applied) * 100).toFixed(1) : 0,
    },
    {
      from: 'Shortlisted',
      to: 'Interview',
      rate: statusCounts.Shortlisted > 0 ? ((statusCounts.Interview / statusCounts.Shortlisted) * 100).toFixed(1) : 0,
    },
    {
      from: 'Interview',
      to: 'Selected',
      rate: statusCounts.Interview > 0 ? ((statusCounts.Selected / statusCounts.Interview) * 100).toFixed(1) : 0,
    },
  ];

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">Recruitment Funnel</h3>
          <p className="text-gray-600 dark:text-gray-400">Applicant flow through stages</p>
        </div>
        <div className="flex items-center space-x-2 text-green-600 dark:text-green-400">
          <TrendingUp className="w-5 h-5" />
          <span className="font-semibold">12% conversion</span>
        </div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 20, right: 30, left: 100, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" />
            <YAxis 
              type="category" 
              dataKey="stage" 
              width={80}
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
              radius={[0, 8, 8, 0]}
              background={{ fill: '#f3f4f6' }}
            >
              {data.map((entry, index) => (
                <rect
                  key={`bar-${index}`}
                  x={0}
                  y={index * 40 + 10}
                  width={entry.count * 10}
                  height={30}
                  fill={entry.color}
                  rx={8}
                  ry={8}
                />
              ))}
              <LabelList
                dataKey="count"
                position="right"
                fill="#374151"
                fontSize={14}
                fontWeight="bold"
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        {conversionRates.map((rate, index) => (
          <div
            key={index}
            className="p-4 rounded-xl bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">From {rate.from}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">To {rate.to}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{rate.rate}%</p>
                <p className="text-sm text-green-600 dark:text-green-400">Conversion</p>
              </div>
            </div>
            <div className="mt-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500"
                style={{ width: `${rate.rate}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default FunnelChart;