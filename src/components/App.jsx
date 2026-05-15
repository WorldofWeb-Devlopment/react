import Greeting from "./Greeting";
import Weather from "./weather";
import UserStatus from "./UserStatus";
import { FaShoppingCart } from "react-icons/fa";
import { FaComputer } from "react-icons/fa6";
import StyleCard from "./Style";
import ProfileCard from "./ProfileCard";
import IconComponent from "./IconComponents";
import { useEffect, useState } from "react";
import { use } from "react";

function App() {

    // const[count,setCount] = useState(0)

    const [friends,setFriends] = useState(["Alex","John"])
    const addFriend = ()=>{
        setFriends([...friends,"Aravind"])
    } 

    const removeFriend = ()=>{
         setFriends(friends.filter((f)=>f!=="Aravind"))
    }
    const ChangeName = ()=>{
        setFriends(friends.map(f=>f=="Alex"?"Aravind":f))
    }

    const [movie,setMovie] = useState({
        title:"Kong vs Godzila",
        Rating:5
    })

    const changeMovieHandler = ()=>{
        setMovie({...movie,Rating:7})
    }


    const[movies,setMovies] = useState([
        {id:1,Name:"SuperMan",rating:5},
        {id:2,Name:"SpiderMan",rating:7}
    ])

    const changeMovie = () =>{
        setMovies(movies.map((m)=>m.id==1?{...movies,Name:"SuperHeroHulk"}:m))
    }
    return(
        <>
        {movies.map((m)=>(
            <li>{m.Name}</li>
        ))}
        <button onClick={changeMovie}>Change Movie Name</button>

        <h1>{movie.title}</h1>
        <h1>{movie.Rating}</h1>
         <button onClick={changeMovieHandler}>Change</button>
        {/* <h1>Inline Style</h1>
        <FaShoppingCart />
        <FaComputer />
        <StyleCard/>
        <ProfileCard/>
        <IconComponent/> */}
        {/* <h1>{count}</h1>
        <button onClick={()=>{setCount(count+1)}}>+</button>
        <button onClick={()=>{setCount(count-1)}}>-</button> */}
         {friends.map((f)=>(
            <li>{f}</li>
         ))}
         <button onClick={addFriend}>Add a New Friend</button>
         <button onClick={removeFriend}>Remove Friend</button>
         <button onClick={ChangeName}>Change Name</button>
         
        </>
        
    )
}

 


export default App;


    // const timeOftheDay = new Date().getHours();
    // return <>
    //     <Greeting />
    //     <Weather timeOftheDay={timeOftheDay}/>
    //     <UserStatus   loggedIn={true} IsAdmin={true}/>
        
    // </>