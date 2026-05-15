import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import About from "./Components/About";
import Home from "./Components/Home";
import Index from "./Components/Index";
import { Routes, Route, Link } from "react-router-dom";

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      
        <h2>React-routing-concept</h2>
      
      
      <Link to="/">Home</Link>  <br />
      <Link to="/about" >About</Link><br />
      <Link to="/index" >Index</Link>
      

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/index" element={<Index />} />
      </Routes>

    </div>
  )
}

export default App
