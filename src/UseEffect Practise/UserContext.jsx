import { createContext, useState } from "react";
import React from 'react'

const UserContext = createContext();

const UserProvider = ({children}) => {
    const[user,setUser] = useState({name:"Aravind"});

    const updateUser = (newName)=>{
        setUser({name:newName})
    }
  return (
    <UserContext.Provider value={{user,updateUser}}>
     {children}
    </UserContext.Provider>
  )
}
export {UserContext,UserProvider}
