import React from 'react';
import { Sparkles, Send, Loader2 } from 'lucide-react';
import { getAIRecommendations } from '../services/geminiService';
import { Movie } from '../types';

interface AIPromptProps {
  onRecommendations: (movies: Movie[], reasoning: string) => void;
}

export const AIPrompt: React.FC<AIPromptProps> = ({ onRecommendations }) => {
  const [prompt, setPrompt] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;

    setIsLoading(true);
    try {
      const result = await getAIRecommendations(prompt);
      onRecommendations(result.movies, result.reasoning);
      setPrompt('');
    } catch (error) {
      console.error('AI Error:', error);
      alert('Failed to get recommendations. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="glass-morphism rounded-2xl p-8 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-brand-primary flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold">AI Movie Assistant</h3>
            <p className="text-sm text-gray-400">Tell me what you're in the mood for...</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="relative">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., 'I want a mind-bending sci-fi movie like Interstellar' or 'Something funny for a family night'"
            className="w-full bg-brand-dark/50 border border-white/10 rounded-xl py-4 pl-6 pr-16 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 transition-all placeholder:text-gray-500"
          />
          <button
            type="submit"
            disabled={isLoading || !prompt.trim()}
            className="absolute right-2 top-2 bottom-2 px-4 bg-brand-primary text-white rounded-lg hover:bg-brand-primary/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
          </button>
        </form>

        <div className="flex flex-wrap gap-2">
          {['Mind-bending', 'Space Adventure', 'Classic Noir', 'Feel-good Comedy', 'Intense Thriller'].map((tag) => (
            <button
              key={tag}
              onClick={() => setPrompt(`I want a ${tag.toLowerCase()} movie`)}
              className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-gray-400 hover:text-white"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
