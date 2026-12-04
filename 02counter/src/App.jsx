import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { log } from 'three'

function App() {

 let [counter,setCounter]=useState(0)

 const addValue=()=>{

  setCounter(counter+1)
  console.log('add value',counter)

 }

 const removeValue=()=>{
  setCounter(counter-1)
 }

  return (
    <>
      
          <h1>React</h1>
          <h2>counter value: {counter}</h2>
           
           <button onClick={addValue}>add value{counter}</button>
           <br />
           <button onClick={removeValue}>remove value{counter}</button>
           <p>{counter}bye</p>
           </>
   
  )
}

export default App
