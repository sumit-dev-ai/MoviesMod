import React from 'react'
import useMovies from '../context/SearchMoviesContext'
import { ArrowLeft, ArrowRight, Heart } from 'lucide-react';
import movieNotFound from '../../assets/errorStateImage/movieNotFound.png'
import {useNavigate} from 'react-router'
import usePages from '../context/PageContext';


export const MovieCard = () => {
  const { movies, setFavorite, favorite } = useMovies();
    const navigate = useNavigate();
  const{page,setPage,totalPages}=usePages();
  
  const handleFavorite=(e,movie)=>{
    e.stopPropagation();
    //checking if movie is already in favourite list
    const alreadyFavorite=favorite.some((favMovie)=>favMovie.imdbID===movie.imdbID);

    //if already favorite remove it from favorite
    if (alreadyFavorite) {
      setFavorite(
        favorite.filter((favMovie)=>favMovie.imdbID!==movie.imdbID)
      )
    }
    else{
      setFavorite([...favorite,movie])
    }
  }
  if (!movies) {
    return <p className='flex items-center justify-center mt-2 text-2xl text-gray-500'>Search for movies</p>
  }
  if (movies.length === 0) {
    return <p>No results found</p>
  }
  return (
    <div className='flex flex-1 flex-col'>

    <div className=' grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-1 lg:gap-4 p-4  pt-4 md:pt-8'>
      {movies?.map((currMovie) => {
        const isFavorite = favorite.some(
          (favMovie) => favMovie.imdbID === currMovie.imdbID
        );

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
                text-gray-900 bg-gray-200 rounded-full p-1 z-50 
                hover:text-gray-100 ${isFavorite? "bg-orange-600":"bg-gray-600"} hover:scale-105 ease-in duration-200 `} size={45} 
                fill={isFavorite? "red": "none"}
                />
            </div>
          </div>
          <div className='text-xs lg:text-xl line-clamp-1 px-2 lg:px-6 text-center font-semibold text-gray-900 '>{currMovie.Title}</div>
          <div className={'mb-2 lg:pb-4 text-xs lg:text-xl text-center text-gray-600 font-semibold'}>({currMovie.Year})</div>
        </div>
        );
      })}
    </div>
      {/* pages */}
    <div className='flex  items-center justify-center gap-2 mt-auto pt-2 border-t border-gray-500'>
      <button  onClick={()=>setPage(prev=>Math.max(1,prev-1))}>
          <ArrowLeft className='w-10 h-10 cursor-pointer' />
      </button>
      <p>
        {page}/{Math.ceil(totalPages/10)}
      </p>
      <button onClick={()=>setPage(prev=>prev+1)}>
          <ArrowRight className='w-10 h-10 cursor-pointer'/>
      </button>
    </div>
      </div>
  )
}
