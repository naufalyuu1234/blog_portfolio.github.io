import React from 'react';
import { Award } from 'lucide-react';

const CTASection = () => (
  <div className="mt-16">
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl p-8 text-center">
      <Award className="w-12 h-12 text-white mx-auto mb-4" />
      <h3 className="text-2xl font-bold text-white mb-3">
        Ready to work together?
      </h3>
      <p className="text-blue-100 mb-6 max-w-md mx-auto">
        Let's create something amazing and bring your ideas to life!
      </p>
      <a
        href="#contact"
        className="inline-block px-8 py-3 bg-white text-blue-600 rounded-full font-medium hover:shadow-xl hover:scale-105 transition-all duration-200"
      >
        Let's Talk
      </a>
    </div>
  </div>
);

export default CTASection;