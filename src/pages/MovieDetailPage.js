import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useFetch } from "../hooks";

const MovieDetailPage = ({ apiPath }) => {
  const params = useParams();
  const id = params.id;
  console.log(id);
  const url = `https://api.themoviedb.org/3/${apiPath}${id}?api_key=${process.env.REACT_APP_API_KEY}`;
  console.log(url);
  const { data: movie, isLoading, error, setUrl } = useFetch(url);
  console.log(movie);
  console.log(error);
  useEffect(() => {
    const url = `https://api.themoviedb.org/3/${apiPath}${id}?api_key=${process.env.REACT_APP_API_KEY}`;
    setUrl(url);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url]);
  console.log(movie);
  console.log(error);
  return (
    <>
      {error && <p>Some Internal Error</p>}
      {isLoading && movie && <p>Loading...</p>}
      {movie && movie.length === 0 && <p>No Movie to show!</p>}
      {movie && (
        <div class="flex flex-col lg:flex-row justify-between items-center lg:items-start gap-8 py-10 px-6 lg:px-12 bg-gray-100 dark:bg-gray-900">
          <div class="max-w-sm flex-shrink-0">
            <img
              class="rounded-lg shadow-lg"
              src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
              alt={`${movie.original_title} poster`}
            />
          </div>
          <div class="flex flex-col space-y-6 w-full max-w-3xl text-gray-800 dark:text-gray-200">
            <h1 class="text-5xl font-extrabold tracking-tight text-center lg:text-left">
              {movie.original_title}
            </h1>

            <p class="text-lg leading-relaxed text-justify lg:text-left">
              {movie.overview}
            </p>

            <div class="flex flex-wrap gap-3">
              {movie.genres.map((genre) => (
                <span className="mr-2 border border-primary-300 rounded dark:border-primary-600 px-4 py-1.5">
                  {genre.name}
                </span>
              ))}
            </div>

            <div class="flex items-center space-x-4">
              <div class="flex items-center text-yellow-400">
                <svg
                  class="w-4 h-4"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 22 20"
                  aria-hidden="true"
                >
                  <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z"></path>
                </svg>
                <span class="text-lg font-bold">{movie.vote_average}</span>
              </div>
              <span class="text-gray-500 dark:text-gray-400">|</span>
              <Link class="text-sm font-medium text-primary-600 hover:underline dark:text-primary-400"
              >
                {`${movie.vote_count} reviews`}
              </Link>
            </div>

            <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <h2 class="text-2xl font-semibold mb-4">Details:</h2>
              <table class="w-full text-sm text-gray-700 dark:text-gray-300">
                <tbody>
                  <tr class="border-b dark:border-gray-700">
                    <th class="py-2 font-semibold text-left">Runtime:</th>
                    <td class="py-2 text-right">{`${movie.runtime} mins.`}</td>
                  </tr>
                  <tr class="border-b dark:border-gray-700">
                    <th class="py-2 font-semibold text-left">Budget:</th>
                    <td class="py-2 text-right">{movie.budget}</td>
                  </tr>
                  <tr class="border-b dark:border-gray-700">
                    <th class="py-2 font-semibold text-left">Revenue:</th>
                    <td class="py-2 text-right">{movie.revenue}</td>
                  </tr>
                  <tr class="border-b dark:border-gray-700">
                    <th class="py-2 font-semibold text-left">Release Date:</th>
                    <td class="py-2 text-right">{movie.release_date}</td>
                  </tr>
                  <tr>
                    <th class="py-2 font-semibold text-left">IMDB Code:</th>
                    <td class="py-2 text-right">
                      <a
                        href={`https://imdb.com/title/${movie.imdb_id}`}
                        target="_blank"
                        rel="noreferrer"
                        class="text-primary-600 hover:underline dark:text-primary-400"
                      >
                        {movie.imdb_id}
                      </a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MovieDetailPage;
