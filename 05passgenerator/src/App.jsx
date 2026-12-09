import { useState,useCallback,useEffect,useRef } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [password, setPassword] = useState('')
  const [length, setLength] = useState(8)
  const [numbers, setNumbers] = useState(false)
  const [characters, setCharacters] = useState(false)

//useRef hook
const passRef=useRef(null)

  const passGenerator=()=>{
    let pass=""
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numbers) str+="0123456789"
    if(characters) str+="!@#$%^&*()_+"
    for(let i=0;i<length;i++){
      let char=Math.floor(Math.random()*str.length+1)
      pass+=str.charAt(char)
    }
    setPassword(pass)

  }
  const copyPassword=useCallback(()=>{
    passRef.current?.select()
      window.navigator.clipboard.writeText(password)
  },[password])
    useEffect(()=>{
      passGenerator()
    },[length,numbers,characters])

  return (
    <>
    <div className="w-full max-w-md mx-auto bg-orange-400 px-5 shadow-lg rounded-lg
    py-10 mt-20 text-amber-100 text-center" >Password Generator
     <div className='flex shadow-lg rounded-lg overflow-hidden mb-4'>
      <input type="text" value={password} className="bg-amber-50 
      w-full outline-none py-2 px-2 text-zinc-700" 
      readOnly 
      ref={passRef}
      placeholder='Password' />

      <button  onClick={copyPassword}
      className="bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-700">
        Copy
      </button>

     </div>
     <div className='flex text-sm gap-x-2'>
      <div className='flex items-center gap-x-2'>
        <input type="range" min={8}  max={20} value={length} 
        className='cursor-pointer' 
        onChange={(e)=>{setLength(e.target.value)}}/>
        <label>Length:{length}</label>
     </div>
<div className='flex items-center gap-x-2'>
  <input type="checkbox" defaultChecked={numbers} 
   onChange={(e)=>{setNumbers((prev)=>!prev)}}/>
    
   <label>Numbers</label>

</div>
<div className='flex items-center gap-x-2'>
  <input type="checkbox" checked={characters}
   onChange={(e)=>{setCharacters((prev)=>!prev)}} />
   <label>Characters</label>
</div>
    </div>
    </div>
    </>
  )
}

export default App
