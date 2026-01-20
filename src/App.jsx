import React, { useState, useEffect } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import Header from './components/Header';
import StatsCards from './components/StatsCards';
import ApplicantTable from './components/ApplicantTable';
import ApplicantForm from './components/ApplicantForm';
import FunnelChart from './components/FunnelChart';
import SkillsChart from './components/SkillsChart';
import ExperienceChart from './components/ExperienceChart';
import Login from './components/Login';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingApplicant, setEditingApplicant] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Load applicants from localStorage
    const savedApplicants = JSON.parse(localStorage.getItem('hr_applicants') || '[]');
    setApplicants(savedApplicants);
    
    // Load user from localStorage
    const savedUser = JSON.parse(localStorage.getItem('hr_user'));
    if (savedUser) {
      setIsAuthenticated(true);
      setUser(savedUser);
    }
    
    // Check dark mode preference
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    setDarkMode(isDarkMode);
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('hr_users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
      setIsAuthenticated(true);
      setUser({ email: user.email, name: user.name });
      localStorage.setItem('hr_user', JSON.stringify({ email: user.email, name: user.name }));
      toast.success('Login successful!');
      return true;
    } else {
      toast.error('Invalid credentials');
      return false;
    }
  };

  const signup = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem('hr_users') || '[]');
    
    if (users.some(u => u.email === email)) {
      toast.error('Email already registered');
      return false;
    }

    users.push({ name, email, password });
    localStorage.setItem('hr_users', JSON.stringify(users));
    
    setIsAuthenticated(true);
    setUser({ email, name });
    localStorage.setItem('hr_user', JSON.stringify({ email, name }));
    
    toast.success('Account created successfully!');
    return true;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('hr_user');
    toast.success('Logged out successfully');
  };

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem('darkMode', newDarkMode.toString());
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleAddApplicant = (applicant) => {
    const newApplicants = [...applicants, applicant];
    setApplicants(newApplicants);
    localStorage.setItem('hr_applicants', JSON.stringify(newApplicants));
    setShowForm(false);
    toast.success('Applicant added successfully!');
  };

  const handleUpdateApplicant = (updatedApplicant) => {
    const newApplicants = applicants.map(app => 
      app.id === updatedApplicant.id ? updatedApplicant : app
    );
    setApplicants(newApplicants);
    localStorage.setItem('hr_applicants', JSON.stringify(newApplicants));
    setEditingApplicant(null);
    toast.success('Applicant updated successfully!');
  };

  const handleDeleteApplicant = (id) => {
    const newApplicants = applicants.filter(app => app.id !== id);
    setApplicants(newApplicants);
    localStorage.setItem('hr_applicants', JSON.stringify(newApplicants));
    toast.success('Applicant deleted successfully!');
  };

  const handleEditClick = (applicant) => {
    setEditingApplicant(applicant);
    setShowForm(true);
  };

  if (!isAuthenticated) {
    return <Login onLogin={login} onSignup={signup} darkMode={darkMode} toggleDarkMode={toggleDarkMode} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Toaster position="top-right" />
      
      <Header 
        user={user} 
        onLogout={logout} 
        darkMode={darkMode} 
        toggleDarkMode={toggleDarkMode}
        onAddClick={() => setShowForm(true)}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <StatsCards applicants={applicants} />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <FunnelChart applicants={applicants} />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1"
          >
            <SkillsChart applicants={applicants} />
          </motion.div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <ExperienceChart applicants={applicants} />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <ApplicantTable 
            applicants={applicants}
            onEdit={handleEditClick}
            onDelete={handleDeleteApplicant}
          />
        </motion.div>
      </main>

      <AnimatePresence>
        {showForm && (
          <ApplicantForm
            applicant={editingApplicant}
            onSubmit={editingApplicant ? handleUpdateApplicant : handleAddApplicant}
            onClose={() => {
              setShowForm(false);
              setEditingApplicant(null);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;