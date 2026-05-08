import { useState } from "react";

const Count = () =>{
  const[randomNumber,setRandomNumber] = useState(()=>Math.floor(Math.random()*100))
 
 const GenerateRandomNumber =()=>{
  const newrandomNumber = Math.floor(Math.random()*100)
  setRandomNumber(newrandomNumber)
 }
  return(
     <>
     <h1>RandomNumber:{randomNumber}</h1>
     <button onClick={GenerateRandomNumber}>Generate Random Number</button>
     </>
  );
}
export default Count;



