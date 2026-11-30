
import About from "./About";
import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import Calendar from "./Calendar";
import Honorable from "./honorable";



function App() {

  return (
    <>
    {/*Routing*/}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/honorable" element={<Honorable />} />
        <Route path="/calendar" element={<Calendar />} />
        
      </Routes>
    </>
  );
}

export default App;
