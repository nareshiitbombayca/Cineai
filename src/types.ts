export interface Movie {
  id: string;
  title: string;
  description: string;
  rating: number;
  year: number;
  genre: string[];
  posterUrl: string;
  backdropUrl: string;
  duration: string;
  cast: string[];
}

export interface AIRecommendationResponse {
  movies: Movie[];
  reasoning: string;
}
