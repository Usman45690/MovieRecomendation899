import { OpenAIEmbeddings } from '@langchain/openai';
import { ChatOpenAI } from '@langchain/openai';
import { getMovieIndex } from './pinecone-client';
import { Movie, MoodData, RecommendationResult } from './types';

// Map moods to movie characteristics
const moodToGenreMap: Record<string, string[]> = {
  happy: ['Comedy', 'Musical', 'Family', 'Romance'],
  sad: ['Drama', 'Romance', 'Biography'],
  excited: ['Action', 'Adventure', 'Thriller', 'Sci-Fi'],
  relaxed: ['Comedy', 'Family', 'Music', 'Documentary'],
  anxious: ['Horror', 'Thriller', 'Mystery'],
  nostalgic: ['Drama', 'Romance', 'History'],
  adventurous: ['Adventure', 'Action', 'Fantasy', 'Sci-Fi'],
  romantic: ['Romance', 'Drama', 'Music'],
  thoughtful: ['Drama', 'Documentary', 'Biography', 'History'],
  energetic: ['Action', 'Adventure', 'Comedy', 'Music']
};

// Map moods to descriptive keywords for embeddings
const moodKeywords: Record<string, string[]> = {
  happy: ['joyful', 'cheerful', 'uplifting', 'funny', 'light-hearted'],
  sad: ['melancholic', 'emotional', 'heartfelt', 'touching', 'poignant'],
  excited: ['thrilling', 'intense', 'action-packed', 'fast-paced', 'dynamic'],
  relaxed: ['calming', 'peaceful', 'easy-going', 'gentle', 'soothing'],
  anxious: ['suspenseful', 'tense', 'unsettling', 'gripping', 'nail-biting'],
  nostalgic: ['classic', 'retro', 'sentimental', 'memorable', 'timeless'],
  adventurous: ['exploratory', 'bold', 'daring', 'expansive', 'journey'],
  romantic: ['passionate', 'lovely', 'intimate', 'heartwarming', 'affectionate'],
  thoughtful: ['philosophical', 'reflective', 'intellectual', 'profound', 'contemplative'],
  energetic: ['vibrant', 'lively', 'spirited', 'dynamic', 'invigorating']
};

export class RecommendationEngine {
  private embeddings: OpenAIEmbeddings;
  private chatModel: ChatOpenAI;

  constructor() {
    this.embeddings = new OpenAIEmbeddings({
      openAIApiKey: process.env.OPENAI_API_KEY,
      modelName: 'text-embedding-ada-002'
    });

    this.chatModel = new ChatOpenAI({
      openAIApiKey: process.env.OPENAI_API_KEY,
      modelName: 'gpt-4o-mini',
      temperature: 0.7
    });
  }

  /**
   * Generate recommendations based on mood data
   */
  async getRecommendations(moodData: MoodData): Promise<RecommendationResult> {
    try {
      // Create a mood-based query for embedding
      const moodDescription = this.createMoodDescription(moodData);
      const queryEmbedding = await this.embeddings.embedQuery(moodDescription);

      // Query Pinecone for similar movies
      const index = getMovieIndex();
      const queryResponse = await index.query({
        vector: queryEmbedding,
        topK: 10,
        includeMetadata: true
      });

      // Filter and score results based on mood and preferences
      const filteredMovies = this.filterAndScoreMovies(queryResponse.matches, moodData);

      // Sort by score and take top 5
      const sortedMovies = filteredMovies.sort((a, b) => b.score - a.score).slice(0, 5);

      // Extract movie data
      const movies: Movie[] = sortedMovies.map(item => ({
        ...(item.metadata as Movie),
        genre: Array.isArray(item.metadata?.genre) ? item.metadata.genre : [item.metadata?.genre],
        cast: Array.isArray(item.metadata?.cast) ? item.metadata.cast : [item.metadata?.cast],
        moodTags: Array.isArray(item.metadata?.moodTags) ? item.metadata.moodTags : [item.metadata?.moodTags]
      }));

      // Generate explanation using LLM
      const explanation = await this.generateExplanation(moodData, movies);

      return {
        movies,
        explanation
      };
    } catch (error) {
      console.error('Error getting recommendations:', error);
      throw new Error('Failed to generate recommendations');
    }
  }

  /**
   * Create a descriptive text for the mood to use for embedding
   */
  private createMoodDescription(moodData: MoodData): string {
    const { mood, intensity, preferences } = moodData;
    const keywords = moodKeywords[mood.toLowerCase()] || [];
    
    let description = `I'm feeling ${mood} with an intensity of ${intensity}/10. `;
    
    if (keywords.length > 0) {
      description += `I'm in the mood for something ${keywords.join(', ')}. `;
    }
    
    if (preferences.genres && preferences.genres.length > 0) {
      description += `I prefer genres like ${preferences.genres.join(', ')}. `;
    }
    
    if (preferences.decades && preferences.decades.length > 0) {
      description += `I'm interested in movies from the ${preferences.decades.map(d => `${d}s`).join(', ')} era. `;
    }
    
    return description.trim();
  }

  /**
   * Filter and score movies based on mood and preferences
   */
  private filterAndScoreMovies(matches: any[], moodData: MoodData): any[] {
    const { mood, intensity, preferences } = moodData;
    const preferredGenres = moodToGenreMap[mood.toLowerCase()] || [];
    
    return matches.map(match => {
      const movie = match.metadata as Movie;
      let score = match.score; // Base score from vector similarity
      
      // Boost score based on mood alignment
      const moodMatch = movie.moodTags.some(tag => 
        mood.toLowerCase().includes(tag) || tag.includes(mood.toLowerCase())
      );
      
      if (moodMatch) {
        score += 0.2;
      }
      
      // Boost score based on preferred genres
      if (preferences.genres && preferences.genres.length > 0) {
        const genreMatch = movie.genre.some(g => 
          preferences.genres!.some(pref => 
            g.toLowerCase().includes(pref.toLowerCase()) || 
            pref.toLowerCase().includes(g.toLowerCase())
          )
        );
        
        if (genreMatch) {
          score += 0.15;
        }
      } else if (preferredGenres.length > 0) {
        // Use default mood-genre mapping if no explicit preferences
        const genreMatch = movie.genre.some(g => 
          preferredGenres.some(pref => 
            g.toLowerCase().includes(pref.toLowerCase()) || 
            pref.toLowerCase().includes(g.toLowerCase())
          )
        );
        
        if (genreMatch) {
          score += 0.1;
        }
      }
      
      // Boost score based on decade preferences
      if (preferences.decades && preferences.decades.length > 0) {
        const decadeMatch = preferences.decades.some(decade => {
          const decadeStart = decade;
          const decadeEnd = decade + 9;
          return movie.year >= decadeStart && movie.year <= decadeEnd;
        });
        
        if (decadeMatch) {
          score += 0.1;
        }
      }
      
      // Adjust score based on intensity
      // For high intensity, prefer action/adventure; for low intensity, prefer calm genres
      if (intensity > 7) {
        const intenseGenres = ['Action', 'Adventure', 'Thriller', 'Horror'];
        const hasIntenseGenre = movie.genre.some(g => 
          intenseGenres.some(intense => 
            g.toLowerCase().includes(intense.toLowerCase())
          )
        );
        
        if (hasIntenseGenre) {
          score += 0.05;
        }
      } else if (intensity < 4) {
        const calmGenres = ['Comedy', 'Romance', 'Family', 'Music'];
        const hasCalmGenre = movie.genre.some(g => 
          calmGenres.some(calm => 
            g.toLowerCase().includes(calm.toLowerCase())
          )
        );
        
        if (hasCalmGenre) {
          score += 0.05;
        }
      }
      
      return {
        ...match,
        score
      };
    });
  }

  /**
   * Generate a natural language explanation for the recommendations
   */
  private async generateExplanation(moodData: MoodData, movies: Movie[]): Promise<string> {
    const { mood, intensity } = moodData;
    
    const movieTitles = movies.map(m => `${m.title} (${m.year})`).join(', ');
    
    const prompt = `
      Based on a user feeling "${mood}" with an intensity level of ${intensity}/10, 
      I've recommended these movies: ${movieTitles}.
      
      Please provide a friendly, engaging explanation (2-3 sentences) of why these movies 
      are a good match for their current mood. Focus on how the themes, tone, or style 
      of these films align with their emotional state. Don't just list the movies again.
    `;
    
    try {
      const response = await this.chatModel.invoke(prompt);
      return response.content as string;
    } catch (error) {
      console.error('Error generating explanation:', error);
      return `These movies match your ${mood} mood with varying intensities. They offer themes and storytelling styles that complement your current emotional state.`;
    }
  }
}