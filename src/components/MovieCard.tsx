'use client';

import { motion } from 'framer-motion';
import { FaStar, FaCalendarAlt, FaTag } from 'react-icons/fa';
import { Movie } from '@/lib/types';

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 h-full flex flex-col"
    >
      {/* Movie header with title and rating */}
      <div className="p-5 pb-3">
        <div className="flex justify-between items-start">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white truncate flex-1 pr-2">
            {movie.title}
          </h3>
          <div className="flex items-center bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200 px-2 py-1 rounded-full">
            <FaStar className="text-yellow-500 mr-1" />
            <span className="text-sm font-semibold">{movie.rating.toFixed(1)}</span>
          </div>
        </div>
        
        <div className="flex items-center text-gray-600 dark:text-gray-400 text-sm mt-1">
          <FaCalendarAlt className="mr-1" />
          <span>{movie.year}</span>
        </div>
      </div>
      
      {/* Movie details */}
      <div className="px-5 py-3 flex-grow">
        <div className="flex flex-wrap gap-1 mb-3">
          {movie.genre.slice(0, 3).map((g, index) => (
            <span 
              key={index} 
              className="inline-flex items-center text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 px-2 py-1 rounded-full"
            >
              <FaTag className="mr-1" />
              {g}
            </span>
          ))}
        </div>
        
        <p className="text-gray-700 dark:text-gray-300 text-sm line-clamp-3">
          {movie.plot}
        </p>
        
        <div className="mt-3">
          <p className="text-xs text-gray-600 dark:text-gray-400">
            <span className="font-medium">Director:</span> {movie.director}
          </p>
          <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
            <span className="font-medium">Cast:</span> {movie.cast.slice(0, 3).join(', ')}
          </p>
        </div>
      </div>
      
      {/* Mood tags */}
      <div className="px-5 py-3 bg-gray-50 dark:bg-gray-700/50 border-t border-gray-200 dark:border-gray-700">
        <div className="flex flex-wrap gap-1">
          <span className="text-xs font-medium text-gray-700 dark:text-gray-300 mr-2">Mood:</span>
          {movie.moodTags.map((tag, index) => (
            <span 
              key={index} 
              className="text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-200 px-2 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}