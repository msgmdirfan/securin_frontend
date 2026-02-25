import { motion } from 'framer-motion';

export default function GlassPanel({ humidity, wind, pressure, itemVariants }) {
  const stats = [
    { label: 'Humidity', value: `${humidity}%` },
    { label: 'Wind', value: `${wind} km/h` },
    { label: 'Pressure', value: `${pressure} hPa` }
  ];

  return (
    <motion.div 
      variants={itemVariants} 
      className="w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-[32px] p-6 flex flex-row justify-between items-center shadow-2xl"
    >
      {stats.map((stat, idx) => (
        <div key={idx} className="flex flex-col items-center flex-1 px-1">
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/50 mb-2 text-center break-words">
            {stat.label}
          </span>
          <span className="text-white/90 text-sm md:text-base font-medium tracking-wide text-center whitespace-nowrap">
            {stat.value}
          </span>
        </div>
      ))}
    </motion.div>
  );
}