import { useState } from 'react'

import './App.css'

function App() {
  const [color, setColor] = useState("olive")

  return (
    <div className="w-full h-screen duration-100" 
    style={{backgroundColor: color}}>
      <div className='fixed flex flex-wrap justify-center bottom-18 inset-x-0 px-2'>
        <div className='flex flex-wrap gap-3 shadow-xl justify-center px-3 py-3 bg-white rounded-2xl'>
          <button onClick={()=>setColor("red")}
          className='outline-none px-3 py-3 bg-red-600 rounded-2xl
           text-amber-50'>
            Red </button>
            <button onClick={()=>setColor("Green")}
            className='outline-none px-3 py-3 bg-green-600 rounded-2xl
           text-amber-50'>
            Green </button>
            <button onClick={()=>setColor("white")}
            className='outline-none px-3 py-3 bg-white rounded-2xl
           text-black'>
            white</button>
            <button onClick={()=>setColor("Gray")} className='outline-none px-3 py-3 bg-gray-600 rounded-2xl
           text-amber-50'>
            gray</button>
        </div>
      </div>

    </div>
  )
}

export default App
