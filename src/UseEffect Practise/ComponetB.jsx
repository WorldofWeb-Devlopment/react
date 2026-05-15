import { Data } from "./ComponetA";
import { useContext,react } from "react";

export const ComponetB = () => {

  const name = useContext(Data)
  return (
    <div>
        {/* <Data.Consumer>
            {(name=><h1>My Name is {name}</h1>)}
        </Data.Consumer> */}

      <h1>My name is {name}</h1>
    </div>
  )
}
