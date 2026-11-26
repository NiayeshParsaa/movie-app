import React, { useEffect, useState } from 'react'
import Navbar from "./components/Navbar";
import Home from './pages/Home';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import MovieDetails from './pages/MovieDetails';
import Favorites from './pages/Favorites';
import ThemeContext from './context/ThemeContext';
import PopularMovies from './pages/PopularMovies';

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");

    return savedTheme === "light" ? false : true;

  });

  useEffect(() => {
    localStorage.setItem(
      "theme", isDarkMode ? "dark" : "light"
    );
  }, [isDarkMode])

  return (
    <BrowserRouter>
      <ThemeContext.Provider
        value={{ isDarkMode, setIsDarkMode }}
      >
        <div className={`min-h-screen ${isDarkMode ? "bg-slate-950 text-white"
          : "bg-slate-100 text-slate-900"
          }`}
        >
          <Navbar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
          />
          <Routes>
            <Route path="/" element={<Home searchTerm={searchTerm} />} />
            <Route path="/movie/:id" element={<MovieDetails />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/popular" element={<PopularMovies />} />
          </Routes>


        </div>

      </ThemeContext.Provider>
    </BrowserRouter>

  )
}

export default App;

