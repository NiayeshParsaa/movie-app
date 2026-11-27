import { FaArrowRight } from "react-icons/fa";
import { useContext, useEffect, useState } from "react";
import { getPopularMovies } from "../services/tmdb";
import MovieCard from "../components/MovieCard";
import ThemeContext from "../context/ThemeContext";

const Home = ({ searchTerm }) => {
    const { isDarkMode } = useContext(ThemeContext)
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error,setError]=useState(null);

    useEffect(() => {
        const loadMovies = async () => {
            try{
                const data = await getPopularMovies();
                setMovies(data.results);
            }
            catch(error){
                setError("Unable to load movies. Please try again later.")
            }
            finally{
                setLoading(false);
            }
        };
        loadMovies();
    }, []);

    const filteredMovies =
        movies.filter((movie) =>
            movie.title
                .toLowerCase()
                .includes(searchTerm.toLowerCase())
        );

    if (loading) {
        return (
            <main
                className={`min-h-screen pt-10 ${isDarkMode ? "bg-[#07111f] text-slate-400 " : " bg-slate-100 text-slate-800"
                    }`}>

                <p className="text-center">...Loading</p>

            </main>
        );
    }

if (error) {
    return (
        <main className={`min-h-screen pt-10 ${
        isDarkMode ? "bg-[#07111f] text-slate-400" : "bg-slate-100 text-slate-800"
        }`}>
            <p className="text-center text-red-500">
                {error}
            </p>
            </main>
    );
}


    return (

        <main className={`text-slate-400 ${isDarkMode ? "bg-[#07111f]" : "bg-slate-100"}`}>
            <section className="mx-auto grid w-[90%] max-w-7xl grid-cols-1 items-center gap-8 py-8
            md:gap-10 md:py-10
            lg:grid-cols-12 lg:gap-12 lg:py-12">
                <div className="lg:col-span-4">
                    <h2 className={`text-4xl font-bold leading-tight lg:text-5xl
                        ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                        Find Movies
                        <br />
                        You'll Love
                    </h2>
                    <p className={`mt-5 text-base leading-7 
                    lg:text-lg lg:leading-8
                        ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
                        Discover and explore thousands of

                        amazing movies.
                    </p>

                    <button
                        type="button"
                        className="mt-7 flex items-center gap-3 rounded-xl bg-red-700 px-4 py-3
                         font-semibold text-white transition hover:bg-red-600
                         sm:px-6 lg:px-7 lg:py-3.5"

                        onClick={() => {
                            document.getElementById("popular-movies")
                                ?.scrollIntoView({ behavior: "smooth" })
                        }}
                    >
                        Explore Now
                        <FaArrowRight />
                    </button>
                </div>
                <div className="overflow-x-auto lg:col-span-8">
                    <div className="flex gap-3 lg:gap-4">
                        {movies.slice(0, 5).map((movie) => (

                            <div key={movie.id}
                                className="w-36 shrink-0">

                                <MovieCard
                                    id={movie.id}
                                    title={movie.title}
                                    posterPath={movie.poster_path}
                                    hero={true}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="popular-movies">
                <div className="mx-auto w-[90%] max-w-7xl py-6 lg:py-8 ">

                    <div className="mb-6 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="h-6 w-1 rounded-full bg-red-700"></div>
                            <h2 className={`text-xl font-bold sm:text-2xl ${isDarkMode ? "text-white" : "text-slate-900"}`}>Popular Movies</h2>

                        </div>

                    </div>

                    <div className="grid grid-cols-2
                sm:grid-cols-2 
                md:grid-cols-3
                lg:grid-cols-4 
                gap-6">

                        {filteredMovies.length === 0 ? (
                            <p className={isDarkMode ? "text-slate-400" : "text-slate-600"}>
                                No movies found
                            </p>
                        ) : (filteredMovies.map((movie) => (
                            <MovieCard
                                key={movie.id}
                                id={movie.id}
                                title={movie.title}
                                posterPath={movie.poster_path}
                                releaseDate={movie.release_date}
                                rating={movie.vote_average}
                            />
                        ))
                        )}

                    </div>

                </div>
            </section>
        </main>
    );
}


export default Home;