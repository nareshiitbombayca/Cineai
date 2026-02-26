import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MovieCarousel } from './components/MovieCarousel';
import { AIPrompt } from './components/AIPrompt';
import { MovieDetailsModal } from './components/MovieDetailsModal';
import { INITIAL_MOVIES } from './constants';
import { Movie } from './types';
import { Sparkles, History, Heart } from 'lucide-react';

export default function App() {
  const [movies, setMovies] = React.useState<Movie[]>(INITIAL_MOVIES);
  const [aiRecommendations, setAiRecommendations] = React.useState<Movie[]>([]);
  const [aiReasoning, setAiReasoning] = React.useState<string | null>(null);
  const [selectedMovie, setSelectedMovie] = React.useState<Movie | null>(null);
  const [featuredMovie, setFeaturedMovie] = React.useState<Movie>(INITIAL_MOVIES[0]);
  const [myList, setMyList] = React.useState<Movie[]>([]);

  React.useEffect(() => {
    // Set a random featured movie on load
    const random = Math.floor(Math.random() * INITIAL_MOVIES.length);
    setFeaturedMovie(INITIAL_MOVIES[random]);

    // Load My List from local storage
    const saved = localStorage.getItem('cineai_mylist');
    if (saved) {
      setMyList(JSON.parse(saved));
    }
  }, []);

  const handleAIRecommendations = (newMovies: Movie[], reasoning: string) => {
    setAiRecommendations(newMovies);
    setAiReasoning(reasoning);
    // Scroll to recommendations
    const element = document.getElementById('ai-results');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleMovieClick = (movie: Movie) => {
    setSelectedMovie(movie);
  };

  return (
    <div className="min-h-screen bg-brand-dark text-white selection:bg-brand-primary selection:text-white">
      <Navbar />
      
      <main>
        <Hero movie={featuredMovie} onInfoClick={handleMovieClick} />

        <div className="relative -mt-32 z-20 pb-20">
          {/* AI Prompt Section */}
          <AIPrompt onRecommendations={handleAIRecommendations} />

          {/* AI Recommendations Results */}
          {aiRecommendations.length > 0 && (
            <div id="ai-results" className="space-y-4 pt-8">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-2 text-brand-primary font-bold">
                  <Sparkles className="w-5 h-5" />
                  <span>AI Recommendations</span>
                </div>
                {aiReasoning && (
                  <p className="text-gray-400 mt-2 italic">"{aiReasoning}"</p>
                )}
              </div>
              <MovieCarousel 
                title="Suggested for You" 
                movies={aiRecommendations} 
                onMovieClick={handleMovieClick} 
              />
            </div>
          )}

          {/* Regular Categories */}
          <MovieCarousel 
            title="Trending Now" 
            movies={INITIAL_MOVIES} 
            onMovieClick={handleMovieClick} 
          />

          <MovieCarousel 
            title="Sci-Fi Masterpieces" 
            movies={INITIAL_MOVIES.filter(m => m.genre.includes('Sci-Fi'))} 
            onMovieClick={handleMovieClick} 
          />

          <MovieCarousel 
            title="Critically Acclaimed" 
            movies={INITIAL_MOVIES.filter(m => m.rating >= 8.5)} 
            onMovieClick={handleMovieClick} 
          />

          {/* Empty State / My List Placeholder */}
          {myList.length > 0 ? (
            <MovieCarousel 
              title="My List" 
              movies={myList} 
              onMovieClick={handleMovieClick} 
            />
          ) : (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="rounded-2xl border border-dashed border-white/10 p-12 flex flex-col items-center text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                  <Heart className="w-8 h-8 text-gray-500" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-bold">Your Watchlist is Empty</h3>
                  <p className="text-gray-400">Add movies to your list to keep track of what you want to watch.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-brand-surface border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <h4 className="font-bold text-gray-400 uppercase text-xs tracking-widest">Company</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold text-gray-400 uppercase text-xs tracking-widest">Support</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold text-gray-400 uppercase text-xs tracking-widest">Social</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Facebook</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-brand-primary font-bold">
                <Sparkles className="w-5 h-5" />
                <span className="uppercase tracking-tighter">CineAI</span>
              </div>
              <p className="text-xs text-gray-600">
                © 2024 CineAI. Powered by Gemini AI. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>

      <MovieDetailsModal 
        movie={selectedMovie} 
        onClose={() => setSelectedMovie(null)} 
      />
    </div>
  );
}
