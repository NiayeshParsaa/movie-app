export const addToFavorites = (movie) => {
    const favorites = JSON.parse(
        localStorage.getItem("favorites")
    ) || [];

    const alreadyExists = favorites.some(
        (favorite) => favorite.id === movie.id
    );

    console.log(alreadyExists);

    if (alreadyExists) {
        return;
    }

    favorites.push(movie);

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

    // console.log(favorites.length);

};

export const isMovieFavorite = (movieId) => {
    const favorites = JSON.parse(
        localStorage.getItem("favorites")
    ) || [];

    return favorites.some(
        (favorite) => favorite.id === movieId
    );
};

export const removeFromFavorites = (movieId) => {

    const favorites = JSON.parse(
        localStorage.getItem("favorites")
    ) || [];

    const updatedFavorites =
        favorites.filter(
            (favorite) => favorite.id !== movieId
        )
    localStorage.setItem(
        "favorites",
        JSON.stringify(updatedFavorites)
    );
}

export const getFavorites = () => {
    const favorites = JSON.parse(
        localStorage.getItem("favorites")) || [];
    return favorites;

}