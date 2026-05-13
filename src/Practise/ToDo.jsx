import { useState } from "react";

function ToDo(){
  const[list,setList] = useState([])
  const[name,setName] = useState("")
  function handleClick(e){
   e.preventDefault();
   setList([...list,name])
   setName("");
  }
  return(
    <>
       <form onSubmit={handleClick}>
    <label>Enter Your Name</label>
    <input type="text"
    value={name}
    placeholder="Enter your Name"
    onChange={(e)=>setName(e.target.value)}/>
    <button>Submit</button>
   </form>
       {list.map((name, index) => (
        <ul key={index}>
          <li>Name:{name}</li>
        </ul>
      ))}
    </>
 
  )
}
export default ToDo;