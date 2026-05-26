import React, { useEffect, useState } from "react";
import api from "../../services/api";
import useMovies from "../context/SearchMoviesContext";
// import { Search } from "lucide-react";
import usePages from "../context/PageContext";

export const SearchBar = () => {
  // step 1 for debounce create state -> debounce logic -> data fetch -> implment in UI
  const [query, setQuery] = useState("");
  const [queryDebounce, setQueryDebounce] = useState("");
  // context call
  const{movies,setMovies,type,year}=useMovies();
  const{page,setTotalPages,totalPages,setPage}=usePages();  
  
  
//Debounce logic
useEffect(()=>{
  const timer=setTimeout(()=>setQueryDebounce(query),500)
  return ()=> clearTimeout(timer);
},[query])

//get movies axios
  // const getMovies = async (val) => {
  //   try {
  //     const moviesData = await api.get("",{
  //       params:{
  //         s: val
  //       }
  //     })
  //     console.log(moviesData.data.Search)
  //     setMovies(moviesData.data.Search);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // }
// get movies axios debounce
useEffect(()=>{
if (!queryDebounce) {
  setMovies(null) ; //removes movies when user removes text from search bar
  return;
}
  const getMovies = async () => {
    try {
      const moviesData = await api.get("",{
        params:{
          s: queryDebounce,
          y:year,
          type:type,
          page:page
        }
      })
      setMovies(moviesData.data.Search || []);
      setTotalPages(moviesData.data.totalResults || 0);
    } catch (error) {
      console.log(error);
    }
  }
  getMovies();
},[queryDebounce,page,type,year])


// const handleSearch = ()=>{
  //   getMovies(queryDebounce);
  
  // }
  
  useEffect(() => {
    setPage(1);
  }, [queryDebounce,type,year,setPage]);
  
  
  return (
    <>
      <input
        type="text"
        placeholder="Search your movies here.."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full py-2 px-4 outline-none "
      />
      {/* <button className="px-4 hover:scale-110 " onClick={handleSearch}> */}
      {/* <button className="px-4 hover:scale-110 "> */}
        {/* <Search /> */}
      {/* </button> */}
    </>
  );
};