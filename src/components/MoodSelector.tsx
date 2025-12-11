'use client';

import { motion } from 'framer-motion';
import { 
  FaSmile, 
  FaMeh, 
  FaFrown, 
  FaAngry, 
  FaSurprise, 
  FaGrinHearts,
  FaTired,
  FaFlushed,
  FaLaugh,
  FaMehBlank
} from 'react-icons/fa';

interface MoodOption {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
}

const moodOptions: MoodOption[] = [
  { id: 'happy', name: 'Happy', icon: <FaSmile />, color: 'bg-yellow-500' },
  { id: 'excited', name: 'Excited', icon: <FaGrinHearts />, color: 'bg-pink-500' },
  { id: 'relaxed', name: 'Relaxed', icon: <FaMeh />, color: 'bg-green-500' },
  { id: 'sad', name: 'Sad', icon: <FaFrown />, color: 'bg-blue-500' },
  { id: 'anxious', name: 'Anxious', icon: <FaFlushed />, color: 'bg-purple-500' },
  { id: 'angry', name: 'Angry', icon: <FaAngry />, color: 'bg-red-500' },
  { id: 'surprised', name: 'Surprised', icon: <FaSurprise />, color: 'bg-indigo-500' },
  { id: 'tired', name: 'Tired', icon: <FaTired />, color: 'bg-gray-500' },
  { id: 'bored', name: 'Bored', icon: <FaMehBlank />, color: 'bg-gray-400' },
  { id: 'nostalgic', name: 'Nostalgic', icon: <FaLaugh />, color: 'bg-orange-500' },
];

interface MoodSelectorProps {
  selectedMood: string;
  onMoodSelect: (mood: string) => void;
}

export default function MoodSelector({ selectedMood, onMoodSelect }: MoodSelectorProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
      {moodOptions.map((mood) => (
        <motion.button
          key={mood.id}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onMoodSelect(mood.id)}
          className={`flex flex-col items-center justify-center p-4 rounded-xl transition-all duration-300 ${
            selectedMood === mood.id
              ? `${mood.color} text-white shadow-lg transform -translate-y-1`
              : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600'
          }`}
        >
          <div className="text-2xl mb-2">{mood.icon}</div>
          <span className="text-sm font-medium">{mood.name}</span>
        </motion.button>
      ))}
    </div>
  );
}