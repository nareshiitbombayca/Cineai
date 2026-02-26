import React from 'react';
import { Play, Info } from 'lucide-react';
import { Movie } from '../types';

interface HeroProps {
  movie: Movie;
  onInfoClick: (movie: Movie) => void;
}

export const Hero: React.FC<HeroProps> = ({ movie, onInfoClick }) => {
  return (
    <div className="relative h-[85vh] w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={movie.backdropUrl} 
          alt={movie.title} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 cinematic-gradient" />
        <div className="absolute inset-0 cinematic-gradient-left hidden md:block" />
      </div>

      {/* Content */}
      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        <div className="max-w-2xl space-y-6">
          <div className="flex items-center gap-2 text-brand-primary font-bold tracking-widest text-sm uppercase">
            <span className="w-8 h-[2px] bg-brand-primary" />
            Featured Movie
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight leading-none">
            {movie.title}
          </h1>
          <p className="text-lg text-gray-300 line-clamp-3 md:line-clamp-none max-w-xl">
            {movie.description}
          </p>
          <div className="flex items-center gap-4 pt-4">
            <button className="flex items-center gap-2 px-8 py-3 bg-white text-black rounded font-bold hover:bg-gray-200 transition-colors">
              <Play className="w-5 h-5 fill-current" />
              Play
            </button>
            <button 
              onClick={() => onInfoClick(movie)}
              className="flex items-center gap-2 px-8 py-3 bg-white/20 text-white rounded font-bold backdrop-blur-md hover:bg-white/30 transition-colors"
            >
              <Info className="w-5 h-5" />
              More Info
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
