import { motion } from 'framer-motion';

export default function WeatherDisplay({ city, temp, condition, itemVariants }) {
  return (
    <motion.div variants={itemVariants} className="text-center w-full mt-12 md:mt-24">
      <h2 className="text-white/90 text-2xl md:text-3xl font-medium tracking-wide">{city}</h2>
      <p className="text-white/60 text-xs md:text-sm tracking-[0.3em] uppercase mt-3">{condition}</p>
      
      {/* Massive, tight-tracked temperature */}
      <h1 className="text-white text-[140px] md:text-[180px] font-semibold leading-none tracking-tighter drop-shadow-2xl my-4 pl-6">
        {Math.round(temp)}°
      </h1>
    </motion.div>
  );
}