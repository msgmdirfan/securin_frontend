import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

import { getTheme } from './utils/theme';
import WeatherDisplay from './components/WeatherDisplay';
import MiniGraph from './components/MiniGraph';
import GlassPanel from './components/GlassPanel';

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        // We pass the API key in the headers, and the city name in the params
        const response = await axios.get('https://weather.indianapi.in/india/cities', {
          params: { city: 'Delhi' }, // You might need to change 'city' to 'name' or 'search' depending on their exact docs
          headers: {
            'X-Api-Key': 'sk-live-qnIsAP3BpIsnNvnw8LtngAB6pIh5J0oxjJpkk7uQ'
          }
        });

        // APIs often return data in different shapes (sometimes an array, sometimes an object).
        // This defensive mapping ensures your UI doesn't crash regardless of the shape.
        const apiData = Array.isArray(response.data) ? response.data[0] : response.data;

        setData({
          city: apiData.city || apiData.name || 'Delhi',
          temp: apiData.temperature || apiData.temp || 24,
          condition: apiData.condition || apiData.description || 'Clear',
          humidity: apiData.humidity || 50,
          wind_speed: apiData.wind_speed || apiData.wind || 12,
          pressure: apiData.pressure || 1012,
        });

      } catch (error) {
        console.error("API Error:", error);
        setData({ error: true });
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, []);

  // Parent animation controls child animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.2, delayChildren: 0.1 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <main className={`relative min-h-screen flex justify-center px-6 md:px-12 transition-colors duration-1000 ease-in-out bg-gradient-to-br ${getTheme(data?.temp)} overflow-hidden`}>
      
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div key="loader" exit={{ opacity: 0 }} className="absolute inset-0 flex items-center justify-center text-white/50 tracking-[0.3em] uppercase text-sm animate-pulse">
            Syncing Atmosphere...
          </motion.div>
        )}

        {!loading && !data?.error && (
          <motion.div 
            key="content"
            initial="hidden" 
            animate="visible" 
            variants={containerVariants}
            className="flex flex-col items-center w-full max-w-md h-screen pt-12 pb-6"
          >
            <WeatherDisplay 
              city={data.city || 'Delhi'} 
              temp={data.temp || 24} 
              condition={data.condition || 'Clear Sky'} 
              itemVariants={itemVariants}
            />
            
            <MiniGraph itemVariants={itemVariants} />
            
            <div className="flex-grow" /> {/* Spacer to push panel to bottom */}

            <GlassPanel 
              humidity={data.humidity || 50} 
              wind={data.wind_speed || 12} 
              pressure={data.pressure || 1012} 
              itemVariants={itemVariants} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}