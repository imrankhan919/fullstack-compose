import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react'

function App() {

  const [text, setText] = useState("")

  useEffect(() => {

    const fetchFromBackend = async () => {
      const response = await fetch("http://localhost:4000/api/blog")
      const data = await response.json()
      setText(data)
    }

    fetchFromBackend()

  }, [])

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h4>Data From Backend : {text.msg}</h4>
    </>
  )
}

export default App
