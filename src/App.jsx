import { useState } from 'react'
import Api2 from './Api2.jsx'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>  
      <Api2/>
    </>
  )
}

export default App
