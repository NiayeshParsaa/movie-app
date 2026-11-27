# Movie App

A responsive movie discovery web application built with React and Tailwind CSS, powered by the TMDB API.

## Features

- Browse popular movies
- Search movies by title within the displayed list
- View movie details, ratings, cast, and directors
- Watch available movie trailers
- Discover similar movies
- Add and remove favorite movies
- Dark and light mode
- Persistent favorites and theme preferences
- Responsive design
- Loading and error handling on the home page

## Technologies

- React.js
- JavaScript
- Tailwind CSS
- React Router
- React Hooks
- Context API
- REST API
- LocalStorage

## Installation

Make sure Node.js and npm are installed on your system.

Clone or download the repository from GitHub.

Open the project folder in VS Code and run the following command in the terminal:

```bash
npm install
```


## API Configuration

Get an API key from [TMDB](https://www.themoviedb.org/settings/api).

Create a .env file in the root directory, next to package.json, and add:

```env
REACT_APP_TMDB_API_KEY=your_api_key
```

Replace your_api_key with your actual TMDB API key.

## Run the Project

Start the development server:

```bash
npm start
```


Open http://localhost:3000 in your browser, or use the address shown in the terminal.

## Future Improvements

- Pagination
- Advanced movie filtering
- Expanded movie search

## Attribution

This product uses the TMDB API but is not endorsed or certified by TMDB.