import { UserContext } from "./UserContext";
import { useContext } from "react";
import React from 'react'

export const UserProfile = () => {
    const {user} = useContext(UserContext)
  return (
    <div>
        <h1>UserProfile</h1>
        <p>Name:{user.name}</p>
    </div>
  )
}
