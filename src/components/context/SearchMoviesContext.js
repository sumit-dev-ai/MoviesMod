import React, { createContext, useContext } from 'react'

export const SearchMoviesContext = createContext({
    movies:null,
    setMovies:()=>{},

    year:"",
    setYear: ()=>{},

    type:"",
    setType:()=>{},

    favorite:[],
    setFavorite:()=>{}
});

//provider
export const SearchMoviesContextProvider=SearchMoviesContext.Provider;

export default function useMovies(){
    return useContext(SearchMoviesContext)
}