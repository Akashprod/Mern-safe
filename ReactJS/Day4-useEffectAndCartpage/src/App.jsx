import React, { useState } from 'react'
import Timer from './Components/Timer';
import './App.css';
import { CartContainer } from './Components/CartContainer'
// import { Count } from './Components/Count'

export const App = () => {

  const [showTimer,setShowTimer] = useState(true);
  return (
    <div className='container'><CartContainer/></div>
    // <div><Count/></div>
    // <>
    //   {showTimer && <Timer />}
    //   <button onClick={()=>setShowTimer(!showTimer)}>
    //   {showTimer ? "Hide Timer " : "Show Timer"}
    //   </button>
    // </>
  )
}
