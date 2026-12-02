
import About from "./About";
import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import Calendar from "./Calendar";
import Honorable from "./honorable";
import Sabbath1 from "./Days/Sabbath1";



function App() {

  return (
    <>
    {/*Routing*/}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/honorable" element={<Honorable />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/sabbath1" element={<Sabbath1 />} />
        
      </Routes>
    </>
  );
}

export default App;
