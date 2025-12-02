import React from 'react';
import { User } from 'lucide-react';

const SectionHeader = ({ 
  icon: Icon = User, 
  title, 
  subtitle, 
  align = "left", // Opsi: 'left' atau 'center'
  className = "" 
}) => {
  
  // Style jika rata kiri (default untuk section konten)
  if (align === "left") {
    return (
      <div className={`flex items-center gap-4 mb-10 ${className}`}>
        <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200 transform -rotate-3 flex-shrink-0">
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
            {title}
          </h2>
          {subtitle && (
            <p className="text-gray-500 text-sm mt-1">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    );
  }

  // Style jika rata tengah (bagus untuk judul halaman utama)
  return (
    <div className={`flex flex-col items-center text-center mb-12 ${className}`}>
      <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-200 transform rotate-3 mb-6">
        <Icon className="w-8 h-8 text-white" />
      </div>
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
        {title}
      </h2>
      {subtitle && (
        <p className="text-gray-500 text-lg max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;