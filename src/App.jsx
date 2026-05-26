import {   useState } from 'react'

import { AppLayout } from './components/layout/AppLayout';
import { Favorites } from './Pages/Favorites';
import { Home } from './Pages/Home';
import {  Movie } from './Pages/Movie';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { SearchMoviesContextProvider } from './components/context/SearchMoviesContext';
import { ThemeProvider } from './components/context/ThemeContext';

function App() {
  const [movies,setMovies]=useState(null);
  const[year,setYear]=useState("");
  const[type,setType]=useState("");
  const[favorite,setFavorite]=useState([]);
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout />,
      children: [
        {
          index : true,
          element: <Home />
        },
        {
          path: "favorite",
          element: <Favorites />
        },
        {
          path: "movie/:id",
          element: <Movie />
        },
      ]
    },




  ]);

  return (
    <ThemeProvider>

    <SearchMoviesContextProvider value={{movies,setMovies, type, setType , year , setYear ,favorite,setFavorite }}>
      <RouterProvider router={router} />
    </SearchMoviesContextProvider>
    </ThemeProvider>
  )
}

export default App
