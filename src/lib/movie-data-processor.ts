import { Movie } from './types';
import { OpenAIEmbeddings } from '@langchain/openai';
import { getMovieIndex } from './pinecone-client';
import { extendedMovieDataset } from './movie-dataset';

// Use the extended movie dataset
export const sampleMovies: Movie[] = extendedMovieDataset;

// Process movies and create embeddings
export async function processMovies(movies: Movie[] = sampleMovies) {
  try {
    const embeddings = new OpenAIEmbeddings({
      openAIApiKey: process.env.OPENAI_API_KEY,
      modelName: 'text-embedding-ada-002'
    });

    const index = getMovieIndex();

    // Process each movie to create embeddings
    for (const movie of movies) {
      // Create a text representation of the movie for embedding
      const movieText = `
        Title: ${movie.title}
        Year: ${movie.year}
        Genres: ${movie.genre.join(', ')}
        Director: ${movie.director}
        Cast: ${movie.cast.join(', ')}
        Plot: ${movie.plot}
        Rating: ${movie.rating}
        Mood Tags: ${movie.moodTags.join(', ')}
      `.trim();

      // Generate embedding
      const embedding = await embeddings.embedQuery(movieText);

      // Store in Pinecone
      await index.upsert([
        {
          id: movie.id,
          values: embedding,
          metadata: {
            ...movie,
            genre: movie.genre,
            cast: movie.cast,
            moodTags: movie.moodTags
          }
        }
      ]);
    }

    console.log(`Processed ${movies.length} movies`);
    return true;
  } catch (error) {
    console.error('Error processing movies:', error);
    return false;
  }
}