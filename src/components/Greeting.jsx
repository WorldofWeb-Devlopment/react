function Greeting(props){
    
    return(
        <h1>
            {props.timeOftheDay?"Morning":"Afternoon"}
        </h1>
    )
  
}
export default Greeting;