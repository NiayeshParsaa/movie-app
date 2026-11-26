import { useContext } from "react";
import { FaSearch } from "react-icons/fa";
import ThemeContext from "../context/ThemeContext";

const SearchBox = ({ searchTerm, setSearchTerm }) => {
    const { isDarkMode } = useContext(ThemeContext);

    return (
        <div className="relative w-full lg:w-80">

            <label
                htmlFor="movie-search"
                className="sr-only"

            >
                Search for a movie

            </label>
            <FaSearch className="absolute  left-3 top-1/2 -translate-y-1/2 text-slate-500 sm:left-4"/>
            <input
                id="movie-search"
                type="text"
                placeholder="Search movies..."
                value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                className={`w-full rounded-lg border
               pl-10 pr-3 py-2.5 text-sm outline-none
              placeholder:text-slate-500 focus:border-red-500
              sm:pl-12 sm:pr-4 sm:py-3 sm:text-base
              ${isDarkMode ? " border-slate-800 bg-slate-900 text-white"
                : "border-slate-300 bg-white text-slate-900"}
              `}
            />
        </div>
    )
}

export default SearchBox;