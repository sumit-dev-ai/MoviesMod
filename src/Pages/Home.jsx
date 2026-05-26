import React from "react";
import { MovieCard } from "../components/ui/MovieCard";
import { Funnel } from "lucide-react";
import useMovies from "../components/context/SearchMoviesContext";
import { useNavigate } from "react-router-dom";

const movieTypes = [
  { label: "Movies", value: "movie" },
  { label: "Series", value: "series" },
  { label: "Episode", value: "episode" },
];

export const Home = () => {
 const {year,type,setYear,setType}=useMovies();
 const navigate=useNavigate();

  return (
    <div className="flex min-h-screen flex-col px-4 md:px-5">
      <div className="mt-4 flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2 md:flex-row md:items-center">
          <h1 className="text-sm font-semibold uppercase text-gray-500 dark:text-gray-300">
            Select Type
          </h1>
          <div className="flex flex-wrap gap-2">
            {movieTypes.map((currType) => (
              <button
                key={currType.value}
                className={`rounded-md border px-4 py-2 text-sm font-medium transition cursor-pointer md:text-base ${
                  type === currType.value
                    ? "border-orange-600 bg-orange-600 text-white shadow-md"
                    : "border-gray-300 bg-gray-50 text-gray-700 hover:border-orange-500 hover:text-orange-600 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-200"
                }`}
                onClick={() => setType(currType.value)}
              >
                {currType.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <input
            type="number"
            min="1900"
            max="2026"
            placeholder="Enter Year"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="rounded-md border border-gray-300 bg-gray-50 px-4 py-2 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200 dark:border-gray-600 dark:bg-gray-900 dark:text-white md:text-base"
          />
          <button onClick={()=>navigate('/favorite')} className="flex items-center justify-center gap-2 rounded-md border border-orange-600 bg-orange-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-orange-700 cursor-pointer md:text-base">
            <Funnel className="h-5 w-5" />
            <span >Favorite</span>
          </button>
        </div>
      </div>
      <MovieCard />
    </div>
  );
};
