import React from 'react';
import { Briefcase, Calendar, Building2, CheckCircle2 } from 'lucide-react';

const ExperienceCard = ({ role, company, period, description, achievements }) => (
  <div className="group relative bg-white rounded-xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
    
    {/* Header Card: Role & Company */}
    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
      <div>
        <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
          {role}
        </h3>
        <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-gray-500">
          <div className="flex items-center gap-1.5">
            <Building2 className="w-4 h-4" />
            <span className="font-medium text-gray-700">{company}</span>
          </div>
          <span className="hidden md:inline text-gray-300">•</span>
          <div className="flex items-center gap-1.5 bg-gray-50 px-2 py-1 rounded text-gray-500">
            <Calendar className="w-3.5 h-3.5" />
            <span>{period}</span>
          </div>
        </div>
      </div>
    </div>

    {/* Description */}
    <p className="text-gray-600 mb-5 leading-relaxed text-sm md:text-base">
      {description}
    </p>

    {/* Achievements List */}
    <ul className="space-y-3">
      {achievements.map((achievement, idx) => (
        <li key={`achievement-${idx}`} className="flex items-start gap-3 text-sm text-gray-700">
          <CheckCircle2 className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
          <span>{achievement}</span>
        </li>
      ))}
    </ul>
  </div>
);

const ExperienceSection = ({ experiences }) => (
  <section className="py-8">
    {/* Header Section (Konsisten dengan Skills) */}
    <div className="flex items-center gap-4 mb-10">
      <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200 transform -rotate-3">
        <Briefcase className="w-6 h-6 text-white" />
      </div>
      <div>
        <h3 className="text-2xl md:text-3xl font-bold text-gray-800">
          Work Experience
        </h3>
        <p className="text-gray-500 text-sm mt-1">
          Perjalanan karir dan profesional saya.
        </p>
      </div>
    </div>
    
    {/* Card Container */}
    <div className="space-y-6">
      {experiences.map((exp, idx) => (
        <ExperienceCard key={`experience-${idx}`} {...exp} />
      ))}
    </div>
  </section>
);

export default ExperienceSection;