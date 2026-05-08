import { useState } from "react";

function ToDo(){
  const[list,setList] = useState([])
  const[name,setName] = useState("")
  const[email,setEmail] = useState("")
  const[age,setAge] = useState("")

  function handleClick(e){
   e.preventDefault();
   setList([...list,{name,email,age}])
   setName("");
   setEmail("");
   setAge("")
  }
  return(
    <>
       <form onSubmit={handleClick}>
    <label>Enter Your Name</label>
    <input type="text"
    value={name}
    placeholder="Enter your Name"
    onChange={(e)=>setName(e.target.value)}/>
     <label>Enter Your Email</label>
    <input type="text"
    value={email}
    placeholder="Enter your Name"
    onChange={(e)=>setEmail(e.target.value)}/>
    <label>Enter Your Age</label>
    <input type="text"
    value={age}
    placeholder="Enter Your Age",
    onChange={(e)=>setAge(e.target.value)}/>
    <button>Submit</button>
   </form>
       {list.map((item, index) => (
        <ul key={index}>
          <li>Name: {item.name}</li>
          <li>Email:{item.email}</li>
          <li>Age:{item.age}</li>
        </ul>
      ))}
    </>
 
  )
}
export default ToDo;