import { useContext } from "react";
import { IoChevronBack } from "react-icons/io5"
import { useNavigate } from "react-router-dom"
import ThemeContext from "../context/ThemeContext";

const BackButton = () => {
    const navigate = useNavigate();
    const { isDarkMode } = useContext(ThemeContext);
    return (
        <button
            type="button" aria-label="Go Back"
            onClick={() => navigate(-1)}
            className={`flex items-center gap-2 text-lg font-semibold ${isDarkMode ? "text-white" : "text-slate-900"}`}
        >
            <IoChevronBack
                className="text-3xl"
            />
            <span className="hidden sm:inline">Back</span>

        </button>
    )
}

export default BackButton;