
import { createRoot } from 'react-dom/client'
import React from 'react'

import App from './App.jsx'

// const reactElement = {
//   type:'a',
//   props:{
//     href:'https://www.google.com',
//     target:'_blank',
//   },
//   children:"click me to visit google"
//   }
const name = "pranali"
const reactElement = React.createElement(
  'a',
  {href:'https://www.google.com', target:'_blank'},
  'click me plejjjjjjjjjj',
  name
)

  const reactElement1 = (
    <a href="https://www.google.com" target="_blank">
      click here to visit google
    </a>
  )
createRoot(document.getElementById('root')).render(
  reactElement
)
