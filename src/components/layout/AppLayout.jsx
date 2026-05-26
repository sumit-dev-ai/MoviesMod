
import { Footer } from './Footer'
import { Header } from './Header'
import { Outlet } from 'react-router'
import { useTheme } from '../context/ThemeContext'
import { useEffect, useState } from 'react'
import { PageContextProvider } from '../context/PageContext'
 
export const AppLayout = () => {
const [page, setPage] = useState(1);  
const[totalPages,setTotalPages]=useState(1);
  return (
    <PageContextProvider value={{page,setPage,totalPages,setTotalPages}}>

    <div className={`flex flex-col`}>
        <Header/>
        <Outlet />
        <Footer />
    </div>
    </PageContextProvider>
  )
}
