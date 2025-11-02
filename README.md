
Movies App 🎬

Movies App is a web-based movie rating app that uses The Movie Database API (TMDb).
The app allows you to view ratings for popular movies, filter by genre, search by title, and view details for each movie.
Key Features:
View movie list from TMDb.
Filter movies by genre.
Search for movies by title or part of the title.
View detailed movie information on a separate page.
Pagination for navigating through a large number of movies.
Visual components: star ratings, genre badges, movie posters.
Technologies
React + TypeScript
Redux Toolkit for app state
Axios for API requests
Tailwind CSS for styling
React Router for routing
TMDb API for getting movie data

Project structure:
Components: Header, MoviesList, MoviesListCard, PosterPreview, StarsRating, MovieInfo, GenreBadge, UserInfo
Containers: MoviesPage
Redux slices: movieSlice (get movies, genres, search)
Routing: separate page for detailed movie description


for .env :
VITE_API_BASE_URL=https://api.themoviedb.org/3
VITE_API_TOKEN=eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkYTEzYTI1NTBmYTI2OTRjNzM4NzU1M2NlZWFhNTE4YSIsIm5iZiI6MTc2MTQ5Njc3My42ODQsInN1YiI6IjY4ZmU0ZWM1YjJiZWUzZTllZWJiZjMzNSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.OaH2LsjucVIRFmpnluXbUIoDNjo-5FZB3ahirrp-Nog
