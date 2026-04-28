function Greeting(){
    const date = new Date().toLocaleDateString();
    const name = "Aravind"
    return(
        <div>
            <h1>Welcome Home</h1>
            <p>{name}</p>
            <p>{date}</p>
        </div>
    )
}
export default Greeting;