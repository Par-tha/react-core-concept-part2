import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Team from './Team'
import Users from './Users'
import Friends from './Friends'


function App() {
  function handleClick(){
    alert('Button Clicked');
  }
  
  return (
    <>
      <div>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>

      <Friends></Friends>

      <Users></Users>

      <Team></Team>


      <h3>React Core Concept Part 2</h3>
      <button onClick={handleClick}>Click Me</button>
    </>
  )
}

export default App
