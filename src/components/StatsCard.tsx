interface StatsCardProps {
  label: string;
  value: number;
  color: string;
  icon: React.ReactNode;
}

export const StatsCard: React.FC<StatsCardProps> = ({ label, value, color, icon }) => (
  <div className={`${color} rounded-xl p-4 sm:p-6 shadow-lg transform hover:scale-105 transition-all dark:shadow-2xl`}>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs sm:text-sm font-medium opacity-80">{label}</p>
        <p className="text-2xl sm:text-3xl lg:text-4xl font-bold mt-1 sm:mt-2">{value}</p>
      </div>
      <div className="opacity-80 scale-75 sm:scale-100">{icon}</div>
    </div>
  </div>
);