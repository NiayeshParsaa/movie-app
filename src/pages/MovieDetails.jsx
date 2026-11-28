import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieCredits, getMovieDetails, getMovieReleaseDates, getMovieVideos, getSimilarMovies } from "../services/tmdb";
import { FaHeart, FaRegHeart, FaStar } from "react-icons/fa";
import { addToFavorites, isMovieFavorite, removeFromFavorites } from "../services/favorites";
import { CiPlay1 } from "react-icons/ci";
import MovieCard from "../components/MovieCard";
import BackButton from "../components/BackButton";
import { IoMoon, IoSunny } from "react-icons/io5";
import ThemeContext from "../context/ThemeContext";

const MovieDetails = () => {

    const { isDarkMode, setIsDarkMode } = useContext(ThemeContext)
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [certification, setCertification] = useState("");
    const [director, setDirector] = useState(null);
    const [castText, setCastText] = useState("");
    const [isFavorite, setisFavorite] = useState(false);
    const [trailerUrl, setTrailerUrl] = useState(null);
    const [similarMovies, setSimilarMovies] = useState([])


    useEffect(() => {
        const loadMovieDetails = async () => {
            const data = await getMovieDetails(id);

            const releaseDate = await getMovieReleaseDates(id);

            const creditsData = await getMovieCredits(id);

            const videosData = await getMovieVideos(id);
            const trailer = videosData.results.find(
                (video) =>
                    video.type === "Trailer" &&
                    video.site === "YouTube"

            )
            const url = trailer ? `https://www.youtube.com/watch?v=${trailer.key}` : null;

            const similarData = await getSimilarMovies(id);

            const usRelease =
                releaseDate.results.find((item) => item.iso_3166_1 === "US")

            const ageRating =
                usRelease?.release_dates?.find(
                    (release) => release.certification)?.certification

            const director = creditsData.crew.find(
                (person) => person.job === "Director"
            );

            const cast = creditsData.cast.slice(0, 4);
            const castNames = cast.map(
                (person) => person.name
            );

            const text = castNames.join(", ");

            setMovie(data);
            setCertification(ageRating);
            setDirector(director);
            setCastText(text);
            setisFavorite(isMovieFavorite(data.id))
            setTrailerUrl(url)
            setSimilarMovies(similarData);
        };

        loadMovieDetails();
    }, [id])


    if (!movie) {
        return ( 
            <main
            className={`min-h-screen pt-10 ${
                isDarkMode ? "bg-[#07111f] text-slate-400" : "bg-slate-100 text-slate-600"
            }`}>
            <p className="text-center">
                loading...
            </p>
            </main>
        )

    }

    const handleAddToFavorites = () => {
        if (isFavorite) {
            removeFromFavorites(movie.id)
            setisFavorite(false)
        } else {
            addToFavorites(movie)
            setisFavorite(true)
        }

    };
    const handleWatchTrailer = () => {
        if (trailerUrl) {
            window.open(trailerUrl, "_blank")
        }
    }

    const hours = Math.floor(movie.runtime / 60);
    const minutes = movie.runtime % 60;

    return (
        <div className={`min-h-screen px-6 pt-6 pb-12  ${isDarkMode ? "bg-[#07111f] text-white" : "bg-slate-100 text-slate-900"}`}>
            <div className="mx-auto  w-[90%] max-w-7xl ">

                <div className=" relative mb-6 h-10">
                    <div className="absolute left-0 top-0">
                        <BackButton />
                    </div>

                    <button
                        type="button"
                        onClick={() => setIsDarkMode(!isDarkMode)}
                        className="absolute right-0 top-0 text-3xl" >

                        {isDarkMode ? <IoSunny /> : <IoMoon />}

                    </button>

                </div>


                <div className="flex flex-col md:flex-row items-start gap-6 md:gap-12">
                    <img
                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                        alt={movie.title}
                        className=" w-full max-w-xs mx-auto
                        md:w-64 md:shrink-0 rounded-2xl object-cover" />


                    <div className="w-full min-w-0 flex-1">

                        <h1 className={`text-3xl font-bold ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                            {movie.title}
                        </h1>

                        <div className={`mt-3 flex items-center gap-4 ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
                            <span>
                                {movie.release_date?.split("-")[0]}
                            </span>

                            <span>•</span>

                            <span>
                                {hours}h {minutes}m
                            </span>

                            <span>•</span>

                            <span>{certification || "NR"}</span>
                        </div>

                        <div className="mt-4 flex items-center gap-2">

                            <FaStar className="text-yellow-400" />
                            <span className="text-lg font-semibold text-yellow-400">
                                {movie.vote_average.toFixed(1)}
                            </span>
                            <span className={`text-lg font-semibold ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                                / 10
                            </span>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-3">
                            {movie.genres.map((genre) => (
                                <span
                                    key={genre.id}
                                    className={`rounded-lg border px-3 py-1 text-sm
                                         ${isDarkMode ? "border-slate-700  text-slate-300" : "border-slate-300 tesxt-slate-700"}`}
                                >
                                    {genre.name}
                                </span>
                            ))}

                        </div>
                        <p className={`mt-6 max-w-xl leading-7 ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
                            {movie.overview}
                        </p>

                        <p className="mt-6 text-base">
                            <span className={`font-semibold ${isDarkMode ? "text-slate-400" : "text-slate-900"}`}>
                                Director:
                                {" "}
                            </span>
                            <span className={isDarkMode ? "text-slate-400" : "text-slate-600"}>

                                {director?.name}
                            </span>
                        </p>

                        <p className="mt-2 text-base ">
                            <span className={`font-semibold ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                                Cast:
                                {" "}
                            </span>

                            <span className={isDarkMode ? "text-slate-400" : "text-slate-600"}>
                                {castText}
                            </span>
                        </p>


                    </div>

                </div>

                <div className="mt-6 flex flex-col sm:flex-wrap gap-4">
                    <button
                        type="button"
                        onClick={handleAddToFavorites}
                        className="w-full sm:w-52 justify-center flex items-center gap-2 rounded-lg bg-red-700 px-6 py-3 font-semibold text-white
                            transition hover:bg-red-600"
                    >
                        {isFavorite ? <FaHeart /> : <FaRegHeart />}
                        Add To Favorites
                        {/* {isFavorite ? "Remove From Favorites" : "Add To Favorites"} */}
                    </button>

                    <button
                        type="button"
                        onClick={handleWatchTrailer}
                        className={`w-full sm:w-52 justify-center flex items-center gap-2 rounded-lg border  px-6 py-3 font-semibold transition
                             ${isDarkMode ? "border-slate-700 text-white hover:bg-slate-800"
                            : "border-slate-400 text-slate-900 hover:bg-slate-300"} `}>
                        {/* <FaPlay/> */}
                        <CiPlay1 className="text-2xl" />
                        Watch Trailer
                    </button>
                </div>


            </div>
            <section className=" mx-auto mt-16 w-[90%] max-w-7xl">
                <div className="mb-6 flex items-center gap-3 ">
                    <div className="h-6 w-1 rounded-full bg-red-700"></div>
                    <h2 className={`text-2xl font-bold ${isDarkMode ? "text-white" : "text-slate-900"}`}>Similar Movies</h2>
                </div>


                <div className="grid grid-cols-1 gap-5
            sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">

                    {similarMovies.slice(0, 5).map((movie) => (
                        <MovieCard
                            key={movie.id}
                            id={movie.id}
                            title={movie.title}
                            posterPath={movie.poster_path}
                            releaseDate={movie.release_date}
                            rating={movie.vote_average}
                        />
                    ))}

                </div>
            </section>
        </div >


    );
};

export default MovieDetails;