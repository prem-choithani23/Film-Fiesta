import React, { useEffect } from "react";
import { useDynamicTitle, useFetch } from "../hooks";
import { renderSkeletons } from "../components";
import MovieCard from "./components/MovieCard";
import { useSearchParams } from "react-router-dom";

const SearchPage = ({ apiPath }) => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q");
  const url = `https://api.themoviedb.org/3/${apiPath}?api_key=${process.env.REACT_APP_API_KEY}&query=${query}`;
  const { data: movies, isLoading, error, setUrl } = useFetch(url);

  useEffect(() => {
    const url = `https://api.themoviedb.org/3/${apiPath}?api_key=${process.env.REACT_APP_API_KEY}&query=${query}`;
    setUrl(url);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);
  useDynamicTitle(`Search Results for: ${query}`)
  console.log("Loaded...");

  return (
    <div>
      <h2 className="text-4xl dark:text-white">Search Results for : {query}</h2>
      <div className="flex flex-wrap max-sm:justify-evenly">
        {error && <p>Some Internal Error</p>}
        {isLoading && renderSkeletons(6)}
        {movies && movies.length === 0 && <p>No Movies to show!</p>}
        {movies &&
          movies.results.length !== 0 &&
          movies.results.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
      </div>
    </div>
  );
};

export default SearchPage;
