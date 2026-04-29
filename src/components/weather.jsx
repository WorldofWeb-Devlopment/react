function Weather(){
    const temprature = 10
    // return(
    //       <div>
    //         <h1>Weather Information</h1>
    //       {temprature==20 ?(<h1>It's Cold</h1>):
    //        temprature>=15&&temprature<25 ? (<h1>It's Nice Outside</h1>):
    //        temprature>25?(<h1>It's hot outside</h1>):(<h1>Rainy Outside 🤔</h1>)
    //       }
    //       </div>
    // )

    if (temprature==20) {
        return <h1>It's Cold</h1>
    }
     else if(temprature>=15&&temprature<25) {
        return <h1>It's Nice Outside</h1>
    } 
    else if(temprature>25){
       return <h1>It's hot outside</h1>
    }
    else{
        return <h1>Rainy Outside</h1>
    }
   
}
export default Weather;