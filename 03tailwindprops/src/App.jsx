import { useState } from 'react'
import './App.css'
import Card from './component/Card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
  <Card name="Pranali" btntext="Learn More" views="809"/>
<Card name="Chobe" btntext="Discover More" views="900"/>
    </>
  )
}

export default App
