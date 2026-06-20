import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount]=useState(15)

  const increase = () =>{
    console.log("added value" ,count);
  // counter=counter+1;
  if(count<20){
    setCount(count+1)
  }
  }

  const decrease = () =>{
    console.log("Remove value" ,count);
  // counter=counter+1;
  if(count>0){
    
   setCount(count-1)
  }
  }
  //let counter=25;


  return (
    <>
      <h1>Chai With React</h1>
      <h2>Counter:{count}</h2>
      <button onClick={increase}>Add Value</button>
      <br></br>
      <button onClick={decrease}>Remove Value</button>
    </>
  )
}

export default App
