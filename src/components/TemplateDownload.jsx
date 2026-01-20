// एक अलग component बनाएं TemplateDownload.jsx
import React from 'react';
import { Download } from 'lucide-react';

const TemplateDownload = () => {
  const downloadTemplate = () => {
    const template = `Name,Email,Phone,Skills,Experience,Education,Status,AppliedDate
John Doe,john@example.com,+1234567890,"React,JavaScript",5,Masters Degree,Shortlisted,2024-01-15
Jane Smith,jane@example.com,+0987654321,"Node.js,Python",3,Bachelors Degree,Applied,2024-01-16
Robert Johnson,robert@example.com,+1122334455,"Java,Spring Boot",7,Bachelors Degree,Interview,2024-01-17
Sarah Williams,sarah@example.com,+5566778899,"Python,Django,SQL",4,Masters Degree,Selected,2024-01-18
Michael Brown,michael@example.com,+9988776655,"React Native,JavaScript",2,Bachelors Degree,Applied,2024-01-19`;

    const blob = new Blob([template], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'applicants_template.csv';
    a.click();
  };

  return (
    <button
      onClick={downloadTemplate}
      className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors"
    >
      <Download className="w-4 h-4" />
      <span>Download Template</span>
    </button>
  );
};

export default TemplateDownload;