import { useEffect, useState } from "react"

const Example = ()=>{
  const[name,setName] = useState(()=>{
    const saveName = localStorage.getItem("name")
    return saveName ? JSON.parse(saveName):""
  })
 useEffect(()=>{
  localStorage.setItem("name",JSON.stringify(name))
 },[name])
  const onchangeHandler = (event)=>{
     setName(event.target.value)
  }
  const clear =()=>setName("")
  return(
    <div>
      <h1>Your Name :{name}</h1>
      <input type="text"  
      value={name} 
      placeholder="Enter Your Name" 
      onChange={onchangeHandler}/>
      <button onClick={clear}>Clear</button>
    </div>
  )
}
export default Example;