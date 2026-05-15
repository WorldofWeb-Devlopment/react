import React, { createContext } from 'react'
import { ComponetB } from './ComponetB';

export const Data = createContext();

export const ComponetA = () => {
    const name = "Aravind"
  return (
    <div>
       <Data.Provider value={name}>
        <ComponetB/>
       </Data.Provider>
    </div>
  )
}
