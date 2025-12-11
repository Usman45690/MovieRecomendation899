'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaSmile, FaMeh, FaFrown, FaHeart, FaFilm, FaSearch } from 'react-icons/fa';
import MovieCard from '@/components/MovieCard';
import MoodSelector from '@/components/MoodSelector';
import { Movie, MoodData } from '@/lib/types';

export default function Home() {
  const [moodData, setMoodData] = useState<MoodData>({
    mood: '',
    intensity: 5,
    preferences: {}
  });
  const [recommendations, setRecommendations] = useState<Movie[]>([]);
  const [explanation, setExplanation] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleMoodChange = (mood: string) => {
    setMoodData(prev => ({ ...prev, mood }));
  };

  const handleIntensityChange = (intensity: number) => {
    setMoodData(prev => ({ ...prev, intensity }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!moodData.mood) {
      setError('Please select your current mood');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const response = await fetch('/api/recommendations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(moodData),
      });

      if (!response.ok) {
        throw new Error('Failed to get recommendations');
      }

      const data = await response.json();
      setRecommendations(data.movies);
      setExplanation(data.explanation);
    } catch (err) {
      setError('Failed to get recommendations. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 dark:from-gray-900 dark:to-indigo-950 py-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Mood-Based Movie Recommendations
          </h1>
          <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            Discover the perfect movies for your current mood with our AI-powered recommendation system
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 mb-12"
        >
          <form onSubmit={handleSubmit}>
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center justify-center gap-2">
                <FaSmile className="text-yellow-500" /> How are you feeling today?
              </h2>
              
              <MoodSelector 
                selectedMood={moodData.mood} 
                onMoodSelect={handleMoodChange} 
              />
              
              <div className="mt-8">
                <label className="block text-lg font-medium text-gray-900 dark:text-white mb-4">
                  Mood Intensity: {moodData.intensity}/10
                </label>
                <input 
                  type="range" 
                  min="1" 
                  max="10" 
                  value={moodData.intensity}
                  onChange={(e) => handleIntensityChange(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                />
                <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mt-1">
                  <span>Low</span>
                  <span>High</span>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center">
              <button 
                type="submit"
                disabled={loading}
                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium rounded-full shadow-lg hover:from-purple-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-all duration-300 disabled:opacity-50 flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Finding Movies...
                  </>
                ) : (
                  <>
                    <FaSearch /> Get Recommendations
                  </>
                )}
              </button>
            </div>
            
            {error && (
              <div className="mt-6 text-center text-red-600 dark:text-red-400">
                {error}
              </div>
            )}
          </form>
        </motion.div>

        {explanation && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-indigo-900 rounded-2xl shadow-lg p-6 mb-12 border border-blue-100 dark:border-indigo-800"
          >
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <FaHeart className="text-pink-500" /> Why We Recommend These
            </h2>
            <p className="text-gray-700 dark:text-gray-300">{explanation}</p>
          </motion.div>
        )}

        {recommendations.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <FaFilm className="text-red-500" /> Recommended For You
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendations.map((movie, index) => (
                <motion.div
                  key={movie.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 * index }}
                >
                  <MovieCard movie={movie} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
