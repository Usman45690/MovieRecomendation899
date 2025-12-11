export interface Movie {
  id: string;
  title: string;
  year: number;
  genre: string[];
  director: string;
  cast: string[];
  plot: string;
  rating: number;
  poster?: string;
  moodTags: string[];
}

export interface MoodData {
  mood: string;
  intensity: number; // 1-10 scale
  preferences: {
    genres?: string[];
    decades?: number[];
    directors?: string[];
  };
}

export interface RecommendationResult {
  movies: Movie[];
  explanation: string;
}