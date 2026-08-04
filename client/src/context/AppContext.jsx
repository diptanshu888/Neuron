import { createContext, useEffect, useState } from "react";
import { api } from "../api/axios";

export const AppContext=createContext();

export const AppContextProvider=(props)=>{

    const [user,setUser]=useState(null);
    const [loading,setLoading]=useState(true);
    const [dd,setDd]=useState(false);//to display or hide the dropdown used in the Search component (the search component is used in NoteList and Home page 
    //in home page (hero section) we dont display the filter dropdown but we display it in th notelist)

    const fetchUser=async ()=>{
        try{
            const response=await api.get("/auth/me");
            setUser(response.data.user);
        }
        catch(err){
            console.log(err.response.data.message);
            setUser(null);
        }
        finally{
            setLoading(false);
        }
    }

    useEffect(()=>{
        fetchUser();
    },[])
    

    

    const value={
        user,
        setUser,
        loading,
        dd,
        setDd,
    };

    return (
    <AppContext.Provider value={value}>
        {props.children}
    </AppContext.Provider>
    )
}

