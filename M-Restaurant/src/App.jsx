import {  Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Gallery from "./Pages/Gallery";
import Event from "./Pages/Event";
import Menu from "./Pages/Menu";
import Navbar from "./Component/Navbar/Navbar";


const App = () => {
  return (
    <div>
      
      <Navbar/>

      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/Gallery" element={<Gallery/>}></Route>
        <Route path="/Event" element={<Event/>}></Route>
        <Route path="/Menu" element={<Menu/>}></Route>
      </Routes>
    </div>
  )
}

export default App
