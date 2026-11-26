import { FaFilm, FaHeart, FaReact, FaRegHeart, FaRegStar } from "react-icons/fa";
import SearchBox from "./SearchBox";
import { NavLink, useLocation } from "react-router-dom";
import { useContext, useEffect, useRef, useState } from "react";
import { IoClose, IoHomeOutline, IoInformationCircleOutline, IoMoon, IoSearchOutline, IoSettingsOutline, IoSunny } from "react-icons/io5";
import { PiFilmSlate } from "react-icons/pi";
import { SiJavascript, SiTailwindcss } from "react-icons/si";
import ThemeContext from "../context/ThemeContext";

const Navbar = ({ searchTerm, setSearchTerm }) => {

    const { isDarkMode, setIsDarkMode } = useContext(ThemeContext);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isAboutOpen, setIsAboutOpen] = useState(false);
    const menuRef = useRef(null);



    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                menuRef.current &&
                !menuRef.current.contains(event.target)
            ) {
                setIsMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside)

        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
        };
    }, []);
    const location = useLocation();
    const isHomeActive =
        location.pathname === "/" || location.pathname.startsWith("/movie/")



    return (
        <>
            <nav className={`border-b shadow-sm ${isDarkMode ? "border-slate-800 bg-[#0B1120]" : "border-slate-200 bg-white"}`}>

                <div className="mx-auto flex w-[90%] max-w-7xl flex-wrap items-center justify-between py-5
                md:py-5 lg:flex-nowrap">
                    <div className="flex items-center gap-2">
                        <FaFilm className="text-3xl text-red-600 sm:text-4xl" />
                        <h1 className={`whitespace-nowrap text-xl font-bold sm:text-2xl
                            ${isDarkMode ? "text-white" : "text-slate-900"} `}>Movie App</h1>
                    </div>


                    <ul className="hidden items-center gap-10 md:flex">
                        <li>
                            <NavLink
                                to="/"
                                className={`cursor-pointer transition ${isHomeActive ? "font-semibold text-red-500"
                                    : isDarkMode ? "font-medium text-slate-300 hover:text-white"
                                        : "font-medium text-slate-600 hover:text-slate-900"

                                    }`}
                            >
                                Home
                            </NavLink>
                        </li>

                        <li>
                            <NavLink to="/favorites"
                                className={({ isActive }) =>
                                    `cursor-pointer transition ${isActive ? "font-semibold text-red-500"
                                        : isDarkMode ? "font-medium text-slate-300 hover:text-white"
                                            : "font-medium text-slate-600 hover:text-slate-900"
                                    }`
                                }
                            >
                                Favorites
                            </NavLink>
                        </li>
                    </ul>

                    <div className="contents lg:flex lg:items-center lg:gap-4">

                        <div className="order-3 mt-2 w-full md:w-[65%] lg:order-none lg:mt-0 lg:w-auto">
                            <SearchBox
                                searchTerm={searchTerm}
                                setSearchTerm={setSearchTerm}
                            />
                        </div>


                        <div ref={menuRef} className="relative order-2 lg:order-none">

                            <button type="button" aria-label="Open setting menu"
                                className={`flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full
                     border transition hover:border-red-600 
                     ${isDarkMode ? "border-slate-700 text-slate-300 hover:text-white"
                                        : "border-slate-400 text-slate-600 hover:text-slate-900"} `}
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                            >
                                <IoSettingsOutline className="text-lg" />

                            </button>

                            {isMenuOpen && (
                                <div className={`absolute right-0 top-14 z-50 w-44 rounded-xl
                             border p-2 shadow-lg
                             ${isDarkMode ? "border-slate-700 bg-[#0B1120]" : "border-slate-200 bg-white"}`}>

                                    <NavLink
                                        to="/"
                                        className={`flex items-center gap-3 rounded-lg px-3 py-2 transition md:hidden 
                                        ${isDarkMode ? "text-slate-300 hover:bg-slate-800 hover:text-white"
                                                : "text-slate-700 hover:bg-slate-200 hover:text-slate-900"} `}
                                    >
                                        <IoHomeOutline className="text-lg" />
                                        <span>Home</span>
                                    </NavLink>

                                    <NavLink
                                        to="/favorites"
                                        className={`flex items-center gap-3 rounded-lg px-3 py-2 text-slate-300
                                     transition ${isDarkMode ? "text-slate-300 hover:bg-slate-800  hover:text-white"
                                                : "text-slate-700 hover:bg-slate-200 hover:text-slate-900"} `}>

                                        <FaHeart className="text-red-600" />
                                        <span>Favorites</span>
                                    </NavLink>

                                    <div className={`my-2 border-t ${isDarkMode ? " border-slate-700" : " border-slate-300"}`}></div>

                                    <button
                                        type="button"
                                        onClick={() => setIsDarkMode(!isDarkMode)}
                                        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 
                                    transition ${isDarkMode ? " text-slate-300 hover:bg-slate-800 hover:text-white"
                                                : "text-slate-700 hover:bg-slate-200 hover:text-slate-900"}`}>
                                        {isDarkMode ? <IoSunny className="text-lg" /> : <IoMoon className="text-lg" />}

                                        <span>{isDarkMode ? "Light Mode" : "Dark Mode"}</span>
                                    </button>

                                    <div className={`my-2 border-t ${isDarkMode ? " border-slate-700" : " border-slate-300"}`}></div>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsAboutOpen(true);
                                            setIsMenuOpen(false);
                                        }}
                                        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 transition
                                        ${isDarkMode ? "text-slate-300 hover:bg-slate-800 hover:text-white"
                                                : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"} `}>
                                        <IoInformationCircleOutline className="text-xl" />
                                        <span>About</span>
                                    </button>
                                </div>
                            )}

                        </div>
                    </div>
                </div>

            </nav >

            {isAboutOpen && (
                <div
                    onClick={() =>
                        setIsAboutOpen(false)
                    }
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
                    <div onClick={(event => event.stopPropagation())}
                        className={`relative w-[500px] max-w-[90%] rounded-2xl shadow-xl px-5 py-4 sm:px-8 sm:py-6
                     ${isDarkMode ? "bg-[#0B1120] text-white" : "bg-white text-slate-900"}`}>
                        <button
                            type="button"
                            onClick={() =>
                                setIsAboutOpen(false)}
                            className={`absolute right-4 top-3 text-2xl 
                            ${isDarkMode ? " text-slate-400 hover:text-white" : "text-slate-500 hover:text-slate-900"}`}>
                            <IoClose />

                        </button>

                        <div className="flex items-center gap-3">
                            <PiFilmSlate className="text-3xl font-bold sm:text-4xl" />
                            <h2 className={`text-lg font-bold sm:text-2xl ${isDarkMode ? "text-white" : "text-slate-900"} `}>
                                About Movie App
                            </h2>
                        </div>

                        <p className={`mt-4 text-sm sm:mt-6 sm:text-base leading-6 sm:leading-7 
                            ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
                            A simple and modern movie
                            discovery app built with React.
                            Explore movies, view details, and
                            save your favorites using
                            The Movie Database (TMDB) API.
                        </p>

                        <div className="mt-4 grid grid-cols-3 gap-2 sm:mt-6 sm:gap-4">

                            <div className="text-center">
                                <IoSearchOutline className="mx-auto text-xl sm:text-2xl" />
                                <h3 className={`mt-1 text-sm font-semibold sm:text-base 
                                        ${isDarkMode ? "text-white" : "text-slate-900"}`}>Search</h3>

                                <p className={`mt-1 text-xs leading-4 sm:mt-2 sm:text-sm 
                                    ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
                                    Find your favorite movies
                                </p>
                            </div>

                            <div className="text-center">
                                <FaRegStar className="mx-auto text-xl sm:text-2xl" />
                                <h3 className={`mt-1 text-sm font-semibold sm:text-base 
                                        ${isDarkMode ? "text-white" : "text-slate-900"}`}>Discover</h3>

                                <p className={`mt-1 text-xs leading-4 sm:mt-2 sm:text-sm 
                                    ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
                                    Explore popular movies
                                </p>
                            </div>

                            <div className="text-center">

                                    <FaRegHeart className="mx-auto text-xl sm:text-2xl" />
                                    <h3 className={`mt-1 text-sm font-semibold sm:text-base${isDarkMode ? "text-white" : "text-slate-900"} `}>Track</h3>
                            
                                <p className={`mt-1 text-xs leading-4 sm:mt-2 sm:text-sm ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
                                    Save movies you like
                                </p>

                            </div>

                        </div>

                        <div className={`my-4 border-t sm:my-6 ${isDarkMode ? "border-slate-700" : "border-slate-300"}`}></div>

                        <h3 className="text-base font-semibold sm:text-lg">Built With</h3>

                        <div className="mt-4 grid grid-cols-4 gap-2 sm:mt-5 sm:gap-4">

                            <div className="text-center">
                                <FaReact className="mx-auto text-4xl text-cyan-500" />
                                <p className={`mt-2 text-sm ${isDarkMode ? "text-slate-400" : " text-slate-600"}`}
                                >React
                                </p>
                            </div>

                            <div className="text-center">
                                <SiTailwindcss className="mx-auto text-4xl text-sky-500" />
                                <p className={`mt-2 text-sm ${isDarkMode ? "text-slate-400" : " text-slate-600"}`}>
                                    Tailwind CSS
                                </p>
                            </div>

                            <div className="text-center">
                                <SiJavascript className="mx-auto text-4xl text-yellow-400" />
                                <p className={`mt-2 text-sm ${isDarkMode ? "text-slate-400" : " text-slate-600"}`}>
                                    JavaScript
                                </p>
                            </div>

                            <div className="text-center">
                                {/* <SiThemoviedatabase className="mx-auto text-4xl text-teal-400"/>
                                <p className="mt-2 text-sm text-slate-400">TMDB API</p> */}

                                <div className="mx-auto flex h-9 items-center justify-center">
                                    <span className="bg-gradient-to-r from-green-400 via-teal-400 to-sky-500
                                    bg-clip-text
                                    text-lg font-bold text-transparent">TMDB</span>
                                    <span className="ml-1 h-3 w-8 rounded-full bg-sky-500"></span>
                                </div>
                                <p className={`mt-2 text-sm ${isDarkMode ? "text-slate-400" : " text-slate-600"}`}>
                                    TMDB API
                                </p>
                            </div>

                        </div>

                        <div className={`mt-5 flex items-center justify-between text-xs 
                        sm:mt-8 sm:text-sm
                            ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
                            <p className="flex items-center gap-1">Made with
                                {/* <span className="text-red-500">♥</span> */}
                                <FaRegHeart className="text-red-500" />
                                for movie lovers
                            </p>

                            <span>v1.0.0</span>

                        </div>

                    </div>
                </div>
            )
            }

        </>
    )
}
export default Navbar;