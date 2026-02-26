import React from 'react';
import { Search, Bell, User, Film } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-colors duration-300 ${isScrolled ? 'bg-brand-dark shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <Film className="w-8 h-8 text-brand-primary" />
              <span className="text-2xl font-bold tracking-tighter text-brand-primary uppercase">CineAI</span>
            </div>
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-300">
              <a href="#" className="hover:text-white transition-colors">Home</a>
              <a href="#" className="hover:text-white transition-colors">TV Shows</a>
              <a href="#" className="hover:text-white transition-colors">Movies</a>
              <a href="#" className="hover:text-white transition-colors">New & Popular</a>
              <a href="#" className="hover:text-white transition-colors">My List</a>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <button className="text-gray-300 hover:text-white transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="text-gray-300 hover:text-white transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <button className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
              <div className="w-8 h-8 rounded bg-brand-surface flex items-center justify-center">
                <User className="w-5 h-5" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
