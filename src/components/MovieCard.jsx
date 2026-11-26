import { useContext } from "react";
import { FaHeart, FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";
import ThemeContext from "../context/ThemeContext";

const MovieCard = ({ id, title, posterPath, releaseDate, rating, hero = false, onRemove }) => {

    const { isDarkMode } = useContext(ThemeContext);
    const imageUrl = `https://image.tmdb.org/t/p/w500${posterPath}`
    const year = releaseDate?.split("-")[0];
    const vote = rating?.toFixed(1);

    return (
        <Link to={`/movie/${id}`}>
            <div className={`relative overflow-hidden rounded-2xl border shadow-md
                 ${isDarkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"} `}>

                <img src={imageUrl} alt={title}
                    className="h-56 w-full object-cover sm:h-64 lg:h-80"/>

                {onRemove && (
                    <button
                        type="button"
                        onClick={(event) => {
                            event.preventDefault();
                            event.stopPropagation();
                            onRemove();
                        }}
                        className={`absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full
                        text-2xl text-red-700 shadow-lg ${isDarkMode ? "bg-slate-900" : "bg-white"} `}
                    >

                        <FaHeart />
                    </button>
                )
                }

                {!hero && (
                    <div className="px-4 py-3">
                        <h3 className={` truncate text-base font-semibold ${isDarkMode ? "text-white" : "text-slate-900"}`}>{title}</h3>
                        <div className="mt-1 text-sm">
                            <span className={isDarkMode ? "text-slate-400" :"text-slate-600"} >{year}</span>
                            <div className="mt-1 flex items-center gap-1">
                                <FaStar className="text-yellow-400" />
                                <span className="text-yellow-400">{vote}</span>
                            </div>
                        </div>
                    </div>

                )}
            </div>
        </Link>
    )
}

export default MovieCard;