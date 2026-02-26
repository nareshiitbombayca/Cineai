import { Movie } from "./types";

export const INITIAL_MOVIES: Movie[] = [
  {
    id: "1",
    title: "Interstellar",
    description: "When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot, Joseph Cooper, is tasked to pilot a spacecraft, along with a team of researchers, to find a new planet for humans.",
    rating: 8.7,
    year: 2014,
    genre: ["Sci-Fi", "Drama", "Adventure"],
    posterUrl: "https://picsum.photos/seed/interstellar-poster/400/600",
    backdropUrl: "https://picsum.photos/seed/interstellar-backdrop/1920/1080",
    duration: "2h 49m",
    cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"]
  },
  {
    id: "2",
    title: "Inception",
    description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    rating: 8.8,
    year: 2010,
    genre: ["Action", "Sci-Fi", "Thriller"],
    posterUrl: "https://picsum.photos/seed/inception-poster/400/600",
    backdropUrl: "https://picsum.photos/seed/inception-backdrop/1920/1080",
    duration: "2h 28m",
    cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page"]
  },
  {
    id: "3",
    title: "The Dark Knight",
    description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    rating: 9.0,
    year: 2008,
    genre: ["Action", "Crime", "Drama"],
    posterUrl: "https://picsum.photos/seed/darkknight-poster/400/600",
    backdropUrl: "https://picsum.photos/seed/darkknight-backdrop/1920/1080",
    duration: "2h 32m",
    cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart"]
  },
  {
    id: "4",
    title: "The Grand Budapest Hotel",
    description: "A writer encounters the owner of a declining high-class hotel, who tells him of his early years as a lobby boy in the hotel's glorious years under an exceptional concierge.",
    rating: 8.1,
    year: 2014,
    genre: ["Comedy", "Drama", "Adventure"],
    posterUrl: "https://picsum.photos/seed/budapest-poster/400/600",
    backdropUrl: "https://picsum.photos/seed/budapest-backdrop/1920/1080",
    duration: "1h 39m",
    cast: ["Ralph Fiennes", "F. Murray Abraham", "Mathieu Amalric"]
  },
  {
    id: "5",
    title: "Parasite",
    description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
    rating: 8.5,
    year: 2019,
    genre: ["Comedy", "Drama", "Thriller"],
    posterUrl: "https://picsum.photos/seed/parasite-poster/400/600",
    backdropUrl: "https://picsum.photos/seed/parasite-backdrop/1920/1080",
    duration: "2h 12m",
    cast: ["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong"]
  },
  {
    id: "6",
    title: "Dune: Part Two",
    description: "Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.",
    rating: 8.6,
    year: 2024,
    genre: ["Action", "Adventure", "Sci-Fi"],
    posterUrl: "https://picsum.photos/seed/dune2-poster/400/600",
    backdropUrl: "https://picsum.photos/seed/dune2-backdrop/1920/1080",
    duration: "2h 46m",
    cast: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson"]
  }
];
