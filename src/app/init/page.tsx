'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function InitPage() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const initializeDatabase = async () => {
    setLoading(true);
    setMessage('');
    setError('');
    
    try {
      const response = await fetch('/api/process-movies', {
        method: 'POST',
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setMessage(data.message);
      } else {
        setError(data.error || 'Failed to initialize database');
      }
    } catch (err) {
      setError('Failed to connect to the initialization API');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 dark:from-gray-900 dark:to-indigo-950 py-12 px-4 sm:px-6 flex items-center justify-center">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Initialize Movie Database
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Process and load movie data into the vector database
          </p>
          
          <div className="mb-8">
            <button
              onClick={initializeDatabase}
              disabled={loading}
              className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium rounded-full shadow-lg hover:from-purple-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-all duration-300 disabled:opacity-50"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing Movies...
                </div>
              ) : (
                'Initialize Database'
              )}
            </button>
          </div>
          
          {message && (
            <div className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200 p-4 rounded-lg mb-4">
              {message}
            </div>
          )}
          
          {error && (
            <div className="bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200 p-4 rounded-lg mb-4">
              {error}
            </div>
          )}
          
          <div className="mt-8 text-sm text-gray-600 dark:text-gray-400">
            <p className="mb-2">This process will:</p>
            <ul className="text-left list-disc pl-5 space-y-1">
              <li>Load movie data from 1900-2026</li>
              <li>Generate embeddings for each movie</li>
              <li>Store vectors in Pinecone database</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}