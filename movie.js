var myMovie = {
    title: "TS dead",
    year: 2025,
    rating: 9.8,
};
function printMovie(movie) {
    var _a;
    console.log("Title: ".concat(movie.title, ", Year: ").concat(movie.year, ", Rating: ").concat((_a = movie.rating) !== null && _a !== void 0 ? _a : "N/A"));
}
printMovie(myMovie);
