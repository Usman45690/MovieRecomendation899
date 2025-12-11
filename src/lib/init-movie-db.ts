import { processMovies } from './movie-data-processor';

/**
 * Initialize the movie database by processing all movies and storing their embeddings
 */
export async function initializeMovieDatabase() {
  console.log('Initializing movie database...');
  
  try {
    const success = await processMovies();
    
    if (success) {
      console.log('Movie database initialized successfully!');
      return true;
    } else {
      console.error('Failed to initialize movie database');
      return false;
    }
  } catch (error) {
    console.error('Error initializing movie database:', error);
    return false;
  }
}