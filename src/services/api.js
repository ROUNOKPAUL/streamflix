import axios from 'axios';

// Free APIs that work in India without registration
const TVMAZE_BASE_URL = 'https://api.tvmaze.com';
const MOVIE_API_BASE_URL = 'https://api.sampleapis.com/movies';

// Configure axios instances
const tvMazeApi = axios.create({
  baseURL: TVMAZE_BASE_URL,
  timeout: 10000,
});

// TVMaze API functions
export const fetchTVShows = async (page = 0) => {
  try {
    const response = await tvMazeApi.get(`/shows?page=${page}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching TV shows:', error);
    return getFallbackTVShows();
  }
};

export const fetchTVShowDetails = async (showId) => {
  try {
    const response = await tvMazeApi.get(`/shows/${showId}?embed=cast`);
    return response.data;
  } catch (error) {
    console.error('Error fetching TV show details:', error);
    return null;
  }
};

export const fetchTVShowSeasons = async (showId) => {
  try {
    const response = await tvMazeApi.get(`/shows/${showId}/seasons`);
    return response.data;
  } catch (error) {
    console.error('Error fetching seasons:', error);
    return [];
  }
};

export const searchTVShows = async (query) => {
  try {
    const response = await tvMazeApi.get(`/search/shows?q=${query}`);
    return response.data.map(item => item.show);
  } catch (error) {
    console.error('Error searching TV shows:', error);
    return [];
  }
};

export const fetchPopularShows = async () => {
  try {
    const response = await tvMazeApi.get('/shows?page=0');
    return response.data
      .filter(show => show.rating && show.rating.average > 8)
      .slice(0, 20);
  } catch (error) {
    return getFallbackTVShows();
  }
};

export const fetchTopRatedTVShows = async () => {
  try {
    const response = await tvMazeApi.get('/shows?page=0');
    return response.data
      .filter(show => show.rating && show.rating.average)
      .sort((a, b) => b.rating.average - a.rating.average)
      .slice(0, 20);
  } catch (error) {
    return getFallbackTVShows();
  }
};

export const fetchShowsByGenre = async (genre) => {
  try {
    const response = await tvMazeApi.get('/shows?page=0');
    return response.data.filter(show => 
      show.genres && show.genres.includes(genre)
    ).slice(0, 20);
  } catch (error) {
    return getFallbackTVShows();
  }
};

// Movie API functions
export const fetchMovies = async (category = 'animation') => {
  try {
    const response = await axios.get(`${MOVIE_API_BASE_URL}/${category}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching movies:', error);
    return getFallbackMovies();
  }
};

export const fetchTrendingMovies = async () => {
  try {
    const response = await axios.get(`${MOVIE_API_BASE_URL}/classic`);
    return response.data;
  } catch (error) {
    return getFallbackMovies();
  }
};

// Helper functions
export const getTVShowImage = (show, size = 'medium') => {
  if (show.image && show.image[size]) {
    return show.image[size];
  }
  return `https://picsum.photos/seed/${show.id}/250/350`;
};

export const getMoviePoster = (id) => {
  return `https://picsum.photos/seed/movie${id}/400/600`;
};

export const getMovieBackdrop = (id) => {
  return `https://picsum.photos/seed/backdrop${id}/1280/720`;
};

export const getYouTubeTrailer = async (title) => {
  try {
    const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(title + ' trailer')}`;
    return searchUrl;
  } catch (error) {
    return null;
  }
};

// Fallback data
const getFallbackTVShows = () => {
  return [
    {
      id: 1,
      name: "Breaking Bad",
      genres: ["Drama", "Crime", "Thriller"],
      rating: { average: 9.5 },
      image: { 
        medium: "https://picsum.photos/seed/breakingbad/250/350",
        original: "https://picsum.photos/seed/breakingbad/1280/720"
      },
      summary: "A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine in order to secure his family's future.",
      premiered: "2008-01-20",
      status: "Ended",
      runtime: 49
    },
    {
      id: 2,
      name: "Stranger Things",
      genres: ["Drama", "Fantasy", "Horror"],
      rating: { average: 8.7 },
      image: { 
        medium: "https://picsum.photos/seed/stranger/250/350",
        original: "https://picsum.photos/seed/stranger/1280/720"
      },
      summary: "When a young boy disappears, his mother, a police chief and his friends must confront terrifying supernatural forces in order to get him back.",
      premiered: "2016-07-15",
      status: "Running",
      runtime: 51
    },
    {
      id: 3,
      name: "Game of Thrones",
      genres: ["Drama", "Fantasy", "Adventure"],
      rating: { average: 9.2 },
      image: { 
        medium: "https://picsum.photos/seed/got/250/350",
        original: "https://picsum.photos/seed/got/1280/720"
      },
      summary: "Nine noble families fight for control over the lands of Westeros, while an ancient enemy returns after being dormant for millennia.",
      premiered: "2011-04-17",
      status: "Ended",
      runtime: 57
    }
  ];
};

const getFallbackMovies = () => {
  return [
    {
      id: 1,
      title: "The Dark Knight",
      genre: ["Action", "Crime", "Drama"],
      rating: 9.0,
      year: 2008,
      description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
      posterURL: "https://picsum.photos/seed/darkknight/400/600",
      backdropURL: "https://picsum.photos/seed/darkknight/1280/720"
    },
    {
      id: 2,
      title: "Inception",
      genre: ["Sci-Fi", "Action", "Thriller"],
      rating: 8.8,
      year: 2010,
      description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
      posterURL: "https://picsum.photos/seed/inception/400/600",
      backdropURL: "https://picsum.photos/seed/inception/1280/720"
    }
  ];
};