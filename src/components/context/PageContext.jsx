import { createContext, useContext } from "react";

export const PageContext= createContext({
    page:1,
    totalPages:1,
    setPage:()=>{},
    setTotalPages:()=>{}

})
export const PageContextProvider=PageContext.Provider;

export default function usePages(){
    return useContext(PageContext);
}