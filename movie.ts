interface Movie {
  title: string;
  year: number;
  rating?: number;
}

let myMovie: Movie = {
  title: "TS dead",
  year: 2025,
  rating: 9.8,
};

function printMovie(movie: Movie): void {
  console.log(
    `Title: ${movie.title}, Year: ${movie.year}, Rating: ${
      movie.rating ?? "N/A"
    }`
  );
}

printMovie(myMovie);
