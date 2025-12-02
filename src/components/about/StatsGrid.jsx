const StatCard = ({ number, label, icon: Icon }) => (
  <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 text-center group">
    {/* Icon Container */}
    {Icon && (
      <div className="w-12 h-12 mx-auto mb-4 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
        <Icon className="w-6 h-6" />
      </div>
    )}
    
    {/* Number */}
    <div className="text-3xl md:text-4xl font-bold text-gray-800 mb-1 text-white">
      {number}
    </div>
    
    {/* Label */}
    <div className="text-sm font-medium text-gray-500 uppercase tracking-wide text-white">
      {label}
    </div>
  </div>
);

const StatsGrid = ({ stats }) => (
  <section className="py-8">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
      {stats.map((stat, idx) => (
        <StatCard key={`stat-${idx}`} {...stat} />
      ))}
    </div>
  </section>
);

export default StatsGrid;