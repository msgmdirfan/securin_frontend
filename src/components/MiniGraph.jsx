import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

export default function MiniGraph({ data, itemVariants }) {
  const chartData = data || [
    { time: '12', temp: 22 }, { time: '1', temp: 24 }, 
    { time: '2', temp: 25 }, { time: '3', temp: 26 }, 
    { time: '4', temp: 24 }, { time: '5', temp: 22 }
  ];

  return (
    <motion.div variants={itemVariants} className="w-full h-24 md:h-32 mt-4 opacity-80 pointer-events-none">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ffffff" stopOpacity={0.6}/>
              <stop offset="95%" stopColor="#ffffff" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <Area 
            type="monotone" 
            dataKey="temp" 
            stroke="#ffffff" 
            strokeWidth={2} 
            fillOpacity={1} 
            fill="url(#colorTemp)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
}