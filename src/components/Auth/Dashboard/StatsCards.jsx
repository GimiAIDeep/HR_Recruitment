// src/components/Dashboard/StatsCards.jsx
import React from 'react';
import { Users, UserCheck, UserX, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const StatsCards = ({ applicants }) => {
  const stats = {
    total: applicants.length,
    shortlisted: applicants.filter(a => a.status === 'Shortlisted').length,
    selected: applicants.filter(a => a.status === 'Selected').length,
    rejected: applicants.filter(a => a.status === 'Rejected').length,
  };

  const conversionRate = stats.total > 0 ? ((stats.selected / stats.total) * 100).toFixed(1) : 0;

  const cards = [
    {
      title: 'Total Applicants',
      value: stats.total,
      icon: Users,
      color: 'from-blue-500 to-cyan-500',
      change: '+12%',
    },
    {
      title: 'Shortlisted',
      value: stats.shortlisted,
      icon: UserCheck,
      color: 'from-emerald-500 to-green-500',
      change: '+8%',
    },
    {
      title: 'Selected',
      value: stats.selected,
      icon: TrendingUp,
      color: 'from-violet-500 to-purple-500',
      change: '+5%',
    },
    {
      title: 'Conversion Rate',
      value: `${conversionRate}%`,
      icon: TrendingUp,
      color: 'from-orange-500 to-red-500',
      change: '+2.3%',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card, index) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.05 }}
          className="relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 p-6 shadow-lg hover:shadow-2xl transition-all duration-300"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br opacity-10 transform translate-x-16 -translate-y-16">
            <div className={`w-full h-full bg-gradient-to-br ${card.color}`}></div>
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl bg-gradient-to-br ${card.color}`}>
                <card.icon className="w-6 h-6 text-white" />
              </div>
              <span className="text-sm font-medium text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded-full">
                {card.change}
              </span>
            </div>
            
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{card.value}</h3>
            <p className="text-gray-600 dark:text-gray-400">{card.title}</p>
            
            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full bg-gradient-to-r ${card.color}`}
                  style={{ width: `${(card.value / (stats.total || 1)) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default StatsCards;