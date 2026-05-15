  import {  React,useContext, useState } from 'react'
  import { UserContext } from './UserContext';
  
  export const UpdateUser = () => {

    const{updateUser} = useContext(UserContext);
    const[newName,setNewName] = useState("")

    const handleSumbit = e =>{
        e.preventDefault()


        if(newName.trim()){
            updateUser(newName)
            setNewName("")
        }
    }
    return (
      <div>
        <h1>Update User Name</h1>
        <form onSubmit={handleSumbit}>
        <input type='text' value={newName} onChange={(e)=>setNewName(e.target.value)}placeholder='Enter New Name'/>
       <button type='submit'>Submit</button>
        </form>
      </div>
    )
  }
  