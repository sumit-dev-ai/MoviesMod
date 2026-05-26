import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import api from "../services/api";
import { ArrowLeft, Bean, ChevronDown, ChevronUp, Heart, Star } from "lucide-react";
import { SearchBar } from "../components/ui/SearchBar";

export const Movie = () => {
  const [movie, setMovie] = useState(null);
  const [isOpen,setIsOpen]=useState(false)
  const { id } = useParams();
  const navigate = useNavigate();
  console.log(id); // 👈 you’ll get the clicked movie ID

  const getMovieDetail = async (id) => {
    try {
      const movieDetails = await api.get("", {
        params: {
          i: id,
          plot: "full"
        }
      })
      console.log(movieDetails);
      setMovie(movieDetails.data)
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    if (id) {

      getMovieDetail(id);
    }
  }, [id])
  if (!movie) {
    <p>Loading........</p>
  }

  return (
    <div className=" md:m-4 rounded-2xl px-5 py-4">
      {/* Main div */}
      <h1 className="flex items-center text-xl mb-3 md:mb-6 md:text-3xl md:ml-6 gap-2  cursor-pointer" >
        <ArrowLeft className="w-4 h-4 md:w-8 md:h-8" onClick={() => navigate("/")}/><span className="hidden md:block">Back</span></h1>
      <div className="flex flex-col md:flex-row md:justify-between md:gap-10 w-full ">
        {/* movie poster div */}
        <div className="flex md:justify-center lg:w-1/4">
        <img className="w-full h-80 object-contain rounded-2xl lg:h-full lg:object-cover lg:w-fit" src={movie?.Poster} alt="" /></div>

        <div className="flex flex-1">
          {/* movie details and imdb col */}
          <div className="md:grid md:grid-cols-1 w-full">
            {/* details col */}
            <div className="flex flex-col justify-start items-start flex-1">
              {/* div movie  */}
              <div className="flex">
                <div className="font-bold text-3xl mt-2 lg:font-extrabold lg:text-7xl">{movie?.Title} <span className="text-xl lg:text-3xl lg:font-medium">({movie?.Year})</span></div>
                
              </div>
              <div className="flex items-center gap-3 lg:gap-2 mt-8">

                <div className="border text-xl px-2 lg:py-1 rounded-md ">{movie?.Rated}</div>
                <div className="border text-xl lg:py-1 px-2 rounded-md ">{movie?.Runtime}</div>
                <div className="flex flex-1 justify-between items-center md:hidden">
                <div><Star className="text-amber-400 md:hidden" size={20} /></div>
                <div className=" text-xl md:py-0.5 px-2 rounded-md md:text-xl">{movie?.Ratings?.find((r) => r.Source === "Internet Movie Database")?.Value || "N/A"}</div>
                </div>
              </div>

              <div className={'flex flex-col lg:text-2xl mt-7 gap-4 '}>
                <div className=" flex items-center "><span className="font-bold ">Genre: </span><span className="indent-1"> {movie?.Genre}</span></div>
                <div className=" flex items-center"><span className="font-bold ">Director: </span><span className="indent-1"> {movie?.Director}</span></div>
                <div className=" flex items-center"><span className="font-bold ">Actors: </span> <span className="indent-1"> {movie?.Genre}</span></div>
              </div>
              <div>

                <button className="flex items-center border py-2 px-3 my-6 text-sm  lg:my-8 lg:px-6 gap-3 lg:text-2xl rounded-md cursor-pointer hover:scale-105 hover:shadow-md "><Heart />Add To Favorite</button>
              </div>
            </div>
            
         


            <div className="border col-span-2 hidden lg:block ">
              <div className="flex h-full ">

                <div className="flex-1 flex flex-col  justify-center  items-center text-sm md:text-xl p-2 font-bold  border-r border-r-gray-400 ">
                  <p className="text-center ">IMDb </p>
                  <div className=" flex items-center justify-center gap-2">
                    <Star className="w-5 h-5 text-amber-400" /> {movie?.Ratings?.find((r) => r.Source === "Internet Movie Database")?.Value || "N/A"}
                  </div>
                </div>

                <div className="flex-2 md:flex-1 p-2 font-bold flex flex-col justify-center items-center text-sm md:text-xl  border-r border-r-gray-400">
                  <span className="">Rotten Tomatoes </span>
                  <div className="flex items-center justify-center gap-2">
                    <Bean className="w-4 h-4 text-orange-500" /> {movie?.Ratings?.find((r) => r.Source === "Rotten Tomatoes")?.Value || "N/A"}
                  </div>
                </div>
                <div className=" flex-1 p-2  font-bold flex flex-col justify-center items-center text-sm md:text-xl ">
                  <span>Metacritic </span>
                  <div className="flex items-center justify-center gap-2">
                    <Star className="w-5 h-5 text-amber-400" /> {movie?.Ratings?.find((r) => r.Source === "Metacritic")?.Value || "N/A"}
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
      <div className="border col-span-2 sm:hidden md:block lg:hidden rounded-xl">
              <div className="flex h-full ">

                <div className="flex-1 flex flex-col  justify-center  items-center text-sm md:text-xl p-2 font-bold  border-r border-r-gray-400 ">
                  <p className="text-center ">IMDb </p>
                  <div className=" flex items-center justify-center gap-2">
                    <Star className="w-5 h-5 text-amber-400" /> {movie?.Ratings?.find((r) => r.Source === "Internet Movie Database")?.Value || "N/A"}
                  </div>
                </div>

                <div className="flex-2 md:flex-1 p-2 font-bold flex flex-col justify-center items-center text-sm md:text-xl  border-r border-r-gray-400">
                  <span className="">Rotten Tomatoes </span>
                  <div className="flex items-center justify-center gap-2">
                    <Bean className="w-4 h-4 text-orange-500" /> {movie?.Ratings?.find((r) => r.Source === "Rotten Tomatoes")?.Value || "N/A"}
                  </div>
                </div>
                <div className=" flex-1 p-2  font-bold flex flex-col justify-center items-center text-sm md:text-xl ">
                  <span>Metacritic </span>
                  <div className="flex items-center justify-center gap-2">
                    <Star className="w-5 h-5 text-amber-400" /> {movie?.Ratings?.find((r) => r.Source === "Metacritic")?.Value || "N/A"}
                  </div>
                </div>
              </div>

            </div>
      <div className="border border-gray-400 mt-7 p-3 rounded-md">
        <div className="flex justify-between ">
        <h1 className="text-2xl lg:text-4xl font-semibold" >Plot </h1>
        <span className="cursor-pointer" onClick={()=>setIsOpen(!isOpen)}>{isOpen?<ChevronUp size={30}/>:<ChevronDown size={30}/>}</span>

        </div>
        <div className={`indent-10 text-xl lg:text-2xl lg:font-medium text-gray-600 mb-5 mt-5 dark:text-gray-400 ${isOpen?"block":"hidden"}`}>{movie?.Plot}</div>
      </div>
    </div>
  );
};