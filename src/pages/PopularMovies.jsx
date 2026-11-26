import { useEffect, useState } from "react";
import { getPopularMovies } from "../services/tmdb";

const PopularMovies = () => {
    const [movies,setMovies] = useState([]);
    const[loading,setLoading]=useState(true);
    const[currentPage,setCurrentPage]=useState(1);
    const[totalPages,setTatalPages]=useState(1)

    useEffect(()=>{
        let isCancelled = false;

        const fetchMovies = async () => {
            try{
                setLoading(true);

                const data = await getPopularMovies(currentPage);

                if (isCancelled)

                    return;

                    setMovies(data.results);
                    setTatalPages(data.total_pages)
            }
            catch(error){
                if (!isCancelled){
                    console.error(error);
                    setMovies([])
                }
            }

            finally{
                if(!isCancelled){
                    setLoading(false);
                }
            }
        };

        fetchMovies();

        return ()=>{
            isCancelled =true;
        }
    },[currentPage])
    
    return (
        <main>
            <h1>Popular Movies</h1>

        </main>
    );
};

export default PopularMovies;