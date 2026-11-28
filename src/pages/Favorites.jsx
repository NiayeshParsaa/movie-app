import { useContext, useEffect, useState } from "react";
import { getFavorites, removeFromFavorites } from "../services/favorites";
import MovieCard from "../components/MovieCard";
import { IoMoon, IoSunny } from "react-icons/io5";
import BackButton from "../components/BackButton";
import ThemeContext from "../context/ThemeContext";

const Favorites = () => {

    const { isDarkMode, setIsDarkMode } = useContext(ThemeContext)
    const [favorites, setFavorites] = useState([])

    useEffect(() => {
        const savedFavorites = getFavorites();

        setFavorites(savedFavorites)
    }, [])



    const handleRemoveFavorite = (movieId) => {
        removeFromFavorites(movieId)

        setFavorites(
            favorites.filter((movie) =>
                movie.id !== movieId)
        );
    };


    return (
        <main className={`min-h-screen pt-5 pb-12 ${isDarkMode ? "bg-[#07111f] text-white" : "bg-slate-100 text-slate-900"} `}>
            <section className="mx-auto w-[90%] max-w-7xl">

                <div className="mb-10 grid grid-cols-3 items-center">


                    <div className="shrink-0">
                        <BackButton />
                    </div>

                    {/* <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="absolute left-0  flex items-center gap-2 text-lg font-semibold text-white "
                    >
                        <IoChevronBack className="text-3xl" />
                        Back

                    </button> */}


                    <h1 className={`text-xl sm:text-3xl font-bold text-center ${isDarkMode ? "text-white" : "text-slate-900"}`}>Favorites</h1>

                    <button
                        type="button"
                        onClick={() => setIsDarkMode(!isDarkMode)}
                        className="shrink-0 justify-self-end text-2xl sm:text-3xl">

                        {isDarkMode ? <IoSunny /> : <IoMoon />}

                    </button>

                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

                    {favorites.length === 0 ? (
                        <p className={isDarkMode ? "text-slate-400" : "text-slate-600"}>
                            No favorite movies yet.
                        </p>
                    ) : (
                        favorites.map((movie) => (
                            <MovieCard
                                key={movie.id}
                                id={movie.id}
                                title={movie.title}

                                posterPath={movie.poster_path}

                                releaseDate={movie.release_date}

                                rating={movie.vote_average}

                                onRemove={() => handleRemoveFavorite(movie.id)}

                            />
                        ))
                    )}

                </div>

            </section>



        </main>
    );
};
export default Favorites;