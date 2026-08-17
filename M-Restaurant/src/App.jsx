import {  Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Gallery from "./Pages/Gallery";
import Event from "./Pages/Event";
import Menu from "./Pages/Menu";


const App = () => {
  return (
    <div>
      <h1 class="text-3xl font-bold underline">
        Hello world!
      </h1>
      <Home/>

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
