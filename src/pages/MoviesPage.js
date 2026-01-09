import React, { useEffect, useState } from "react";
import MovieCard from "./components/MovieCard";
import { useDynamicTitle, useFetch } from "../hooks";
import { renderSkeletons } from "../components";

const MoviesPage = ({ apiPath, title }) => {
  const [page, setPage] = useState(1);

  const url = `https://api.themoviedb.org/3/${apiPath}?api_key=${process.env.REACT_APP_API_KEY}&page=${page}`;
  const { data: movies, isLoading, error, setUrl } = useFetch(url);

  useDynamicTitle(title);

  useEffect(() => {
    setUrl(url);
  }, [page, apiPath]);

  const handlePrev = () => {
    if (page > 1) setPage((p) => p - 1);
  };

  const handleNext = () => {
    if (movies && page < movies.total_pages) {
      setPage((p) => p + 1);
    }
  };

  return (
    <>
      <div className="flex flex-wrap max-sm:justify-evenly">
        {error && <p>Some Internal Error</p>}
        {isLoading && renderSkeletons(6)}

        {!isLoading &&
          movies?.results?.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}

        {!isLoading && movies?.results?.length === 0 && (
          <p>No Movies to show!</p>
        )}
      </div>

      {/* Pagination Controls */}
      {movies && (
        <div className="flex justify-center items-center gap-4 my-6">
          <button
            onClick={handlePrev}
            disabled={page === 1}
            className="px-4 py-2 bg-gray-700 text-white rounded disabled:opacity-50"
          >
            Previous
          </button>

          <span className="font-semibold">
            Page {page} of {movies.total_pages}
          </span>

          <button
            onClick={handleNext}
            disabled={page === movies.total_pages}
            className="px-4 py-2 bg-gray-700 text-white rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </>
  );
};

export default MoviesPage;
