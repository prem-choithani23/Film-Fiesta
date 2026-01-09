import React, { useEffect, useState } from "react";
import MovieCard from "./components/MovieCard";
import { useDynamicTitle, useFetch } from "../hooks";
import { renderSkeletons } from "../components";

const MoviesPage = ({ apiPath, title }) => {
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [allMovies, setAllMovies] = useState([]);
  const url = `https://api.themoviedb.org/3/${apiPath}?api_key=${process.env.REACT_APP_API_KEY}&page=${page}`;
  const { data: movies, isLoading, error, setUrl } = useFetch(url);

  useDynamicTitle(title);

  useEffect(() => {
    if (movies) {
      setAllMovies((prevMovies) => [...prevMovies, ...movies.results]);
      setHasMore(movies.total_pages > page);
    }
  }, [movies, page]);

  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 200 &&
        !isLoading &&
        hasMore
      ) {
        setPage((prevPage) => prevPage + 1);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isLoading, hasMore]);

  useEffect(() => {
    setUrl(
      `https://api.themoviedb.org/3/${apiPath}?api_key=${process.env.REACT_APP_API_KEY}&page=${page}`
    );
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  return (
    <>
      <div className="flex flex-wrap max-sm:justify-evenly">
        {error && <p>Some Internal Error</p>}
        {isLoading && renderSkeletons(6)}
        {allMovies.length === 0 && !isLoading && <p>No Movies to show!</p>}
        {allMovies.map((movie) => (
          <MovieCard movie={movie} key={movie.id} />
        ))}
      </div>
      {hasMore && !isLoading && <p className="text-center">Loading more...</p>}
    </>
  );
};

export default MoviesPage;
