import React from 'react';
import { Star, Play, Plus } from 'lucide-react';
import { Movie } from '../types';

interface MovieCardProps {
  movie: Movie;
  onClick: (movie: Movie) => void;
}

export const MovieCard: React.FC<MovieCardProps> = ({ movie, onClick }) => {
  return (
    <div 
      className="relative flex-shrink-0 w-[200px] sm:w-[240px] aspect-[2/3] rounded-lg overflow-hidden movie-card-hover group"
      onClick={() => onClick(movie)}
    >
      <img 
        src={movie.posterUrl} 
        alt={movie.title} 
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
      
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
        <h3 className="text-lg font-bold line-clamp-1">{movie.title}</h3>
        <div className="flex items-center gap-2 text-xs text-gray-300 mt-1">
          <span className="flex items-center gap-1 text-yellow-500">
            <Star className="w-3 h-3 fill-current" />
            {movie.rating}
          </span>
          <span>{movie.year}</span>
          <span>{movie.duration}</span>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <button className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:bg-gray-200 transition-colors">
            <Play className="w-4 h-4 fill-current" />
          </button>
          <button className="w-8 h-8 rounded-full bg-brand-surface text-white border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors">
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
