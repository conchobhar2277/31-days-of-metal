
import About from "./About";
import Hell from "./Days/Hell";
import Conan from "./Days/Conan";
import KEA from "./Days/KEA";
import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import Calendar from "./Calendar";
import Honorable from "./honorable";
import Sabbath1 from "./Days/Sabbath1";
import ReignInBlood from "./Days/ReignInBlood";
import Death from "./Days/Death";
import Skourge from "./Days/Skourge";
import Priest from "./Days/Priest";
import Sepultura from "./Days/Sepultura";
import RIS from "./Days/RIS";
import TTD from "./Days/TTD";
import BT from "./Days/BT";
import LAD from "./Days/LAD";
import AC from "./Days/AC";
import Joshy from "./Days/Joshy";
import Snot from "./Days/Snot";
import ROD from "./Days/ROD";
import FP from "./Days/FP";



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
        <Route path="/reigninblood" element={<ReignInBlood />} />
        <Route path="/death" element={<Death />} />
        <Route path="/skourge" element={<Skourge />} />
        <Route path="/priest" element={<Priest />} />
        <Route path="/sepultura" element={<Sepultura />} />
        <Route path="/ris" element={<RIS />} />
        <Route path="/conan" element={<Conan />} />
        <Route path="/TTD" element={<TTD />} />
        <Route path="/bt" element={<BT />} />
        <Route path="/hell" element={<Hell />} />
        <Route path="/lad" element={<LAD />} />
        <Route path="/ac" element={<AC />} />
        <Route path="/joshy" element={<Joshy />} /> 
        <Route path="/snot" element={<Snot />} />
        <Route path="/rod" element={<ROD />} />
        <Route path="/fp" element={<FP />} />
        {/* KEA == new template that changes by day rather than creating new day */}
        <Route path="/kea" element={<KEA day={18} />} />
        <Route path="/ab" element={<KEA day={19}/>} />
        <Route path="/tool" element={<KEA day={20} />} />
        <Route path="/gojira" element={<KEA day={21} />} />
        <Route path="/sigh" element={<KEA day={22} />} />
        </Routes>
    </>
  );
}

export default App;

