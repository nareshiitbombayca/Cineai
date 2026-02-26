import React from 'react';
import { X, Play, Plus, ThumbsUp, Star, Clock, Calendar } from 'lucide-react';
import { Movie } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface MovieDetailsModalProps {
  movie: Movie | null;
  onClose: () => void;
}

export const MovieDetailsModal: React.FC<MovieDetailsModalProps> = ({ movie, onClose }) => {
  if (!movie) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-4xl bg-brand-surface rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto hide-scrollbar"
        >
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="relative aspect-video w-full">
            <img 
              src={movie.backdropUrl} 
              alt={movie.title} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 cinematic-gradient" />
            <div className="absolute bottom-8 left-8 space-y-4">
              <h2 className="text-4xl font-bold">{movie.title}</h2>
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 px-8 py-2 bg-white text-black rounded font-bold hover:bg-gray-200 transition-colors">
                  <Play className="w-5 h-5 fill-current" />
                  Play
                </button>
                <button className="p-2 rounded-full border border-white/50 text-white hover:bg-white/10 transition-colors">
                  <Plus className="w-5 h-5" />
                </button>
                <button className="p-2 rounded-full border border-white/50 text-white hover:bg-white/10 transition-colors">
                  <ThumbsUp className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              <div className="flex items-center gap-4 text-sm font-medium">
                <span className="text-green-500 font-bold">{Math.round(movie.rating * 10)}% Match</span>
                <span className="flex items-center gap-1 text-gray-400">
                  <Calendar className="w-4 h-4" />
                  {movie.year}
                </span>
                <span className="flex items-center gap-1 text-gray-400">
                  <Clock className="w-4 h-4" />
                  {movie.duration}
                </span>
                <span className="px-2 py-0.5 rounded border border-white/20 text-xs uppercase tracking-wider text-gray-400">HD</span>
              </div>
              
              <p className="text-lg text-gray-300 leading-relaxed">
                {movie.description}
              </p>

              <div className="space-y-4">
                <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Cast</h4>
                <div className="flex flex-wrap gap-2">
                  {movie.cast.map((actor) => (
                    <span key={actor} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm">
                      {actor}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Genres</h4>
                <div className="flex flex-wrap gap-2">
                  {movie.genre.map((g) => (
                    <span key={g} className="text-sm text-white hover:underline cursor-pointer">
                      {g}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Rating</h4>
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  <span className="text-xl font-bold">{movie.rating}</span>
                  <span className="text-gray-500 text-sm">/ 10</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
