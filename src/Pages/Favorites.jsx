import React from 'react'
import useMovies from '../components/context/SearchMoviesContext'
import {  Heart } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import movieNotFound from "../assets/errorStateImage/movieNotFound.png";

export const Favorites = () => {
  
const {favorite , setFavorite}=useMovies()
const navigate = useNavigate();

const handleFavorite=(e,movie)=>{
  e.stopPropagation();
    setFavorite(
        favorite.filter((favMovie)=>favMovie.imdbID!==movie.imdbID)
      )
}

  return (
     <div className='flex flex-1 flex-col min-h-screen'>
      <h1 className='flex items-center justify-center uppercase mt-2 font-bold text-2xl'>Favorite page</h1>
    
{favorite.length === 0 && (
  <p className="text-center mt-8 text-3xl text-gray-500">No favorite movies yet</p>
)}


    <div className=' grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-1 lg:gap-4 p-4  pt-4 md:pt-8'>     
      {favorite?.map((currMovie) => {
        return (
        <div key={currMovie.imdbID} className='hover:scale-105 hover:shadow-xl ease-in-out duration-300 card cursor-pointer
        m-2 text-white bg-gray-300 rounded-xl shadow-md overflow-hidden'
        onClick={() => navigate(`/movie/${currMovie.imdbID}`)}
        
        >
          <div className='relative'>
            <img src={currMovie.Poster}
              alt={currMovie.Title} className='w-full h-60 lg:h-100 mb-1 object-cover object-top rounded-xl'
              //code for display default image in movieCard 
              onError={(e) => {
                e.target.onerror = null; // 🛑 prevents loop 
                e.target.src = movieNotFound;
              }}
              />

              {/* favorite icon  */}
            <div>

              <Heart onClick={(e)=>handleFavorite(e,currMovie)} className={`absolute top-0 right-0 w-6 h-6 md:w-8 md:h-8 lg:h-12 lg:w-12 m-4 
                text-gray-900 rounded-full p-1 z-50 
                hover:text-gray-100 bg-orange-600 hover:scale-105 ease-in duration-200 `} size={45} 
                fill={ "red"}
                />
            </div>
          </div>
          <div className='text-xs lg:text-xl line-clamp-1 px-2 lg:px-6 text-center font-semibold text-gray-900 '>{currMovie.Title}</div>
          <div className={'mb-2 lg:pb-4 text-xs lg:text-xl text-center text-gray-600 font-semibold'}>({currMovie.Year})</div>
        </div>
        );
      })}
    </div>

      </div>
  )
  
}
