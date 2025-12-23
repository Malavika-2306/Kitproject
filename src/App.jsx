import Home from "./Components/Home";
import { Route, Routes } from 'react-router-dom';
import About from './Components/About';
import Nav from './Components/Nav';
import NotFound from "./Components/NotFound";

function App(){
  return (
    <>
      <Nav/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/About" element={<About/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
      
    </>
  )
}

export default App
