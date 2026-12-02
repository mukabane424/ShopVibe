import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Services from './pages/Services';
import Employees from './pages/Employees';
import Upload from './pages/Upload';

//Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css';





//Navigation
import {Routes, Route, Link} from 'react-router-dom'

function App (){

  return(

    <div>
      
      <nav>

        <Link to="/" >Home</Link>
        <Link to="/about" >About</Link>
        <Link to="/contact" >Contact</Link>
        <Link to="/services" >Services</Link>
        <Link to="/employees" >Employees</Link>
        <Link to="/upload" >Upload</Link>

      </nav>

      

     


      <Routes>

        <Route  path="/" element={<Home/>} />
        <Route  path="/about" element={<About/>} />
        <Route  path="/contact" element={<Contact/>} />
        <Route  path="/services" element={<Services/>} />
        <Route  path="/employees" element={<Employees/>} />
        <Route  path="/upload" element={<Upload/>} />
        
      </Routes>
      
      
    </div>
  );
}

export default App;
