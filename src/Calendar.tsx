import CalenderEntry from "./CalendarEntry";
import "./Calendar.css";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";

import ronnie from "./assets/ronnie.png";
import sabbath from "./assets/Album-Covers/Sabbath1.jpg";
import slayer from "./assets/Album-Covers/RIB.webp";
import death from "./assets/Album-Covers/SOP.jpg";
import TT from "./assets/Album-Covers/TT.jpg";
import SC from "./assets/Album-Covers/SC.jpg";
import Roots from "./assets/Album-Covers/Roots.jpg";
import Sanshi from "./assets/Album-Covers/Sanshi.avif";
import BE from "./assets/Album-Covers/BE.jpg";
import mark from "./assets/markW.png";
import inf from "./assets/Album-Covers/TTD.jpg";
import set from "./assets/Album-Covers/Set.avif";
import WOJ from "./assets/Album-Covers/WOJ.jpg";
import LAD from "./assets/Album-Covers/LAD.jpg";
import WZ from "./assets/Album-Covers/AC.jpg";
import SV from "./assets/Album-Covers/SV.jpg";
import snot from "./assets/Album-Covers/GS.jpg";
import DOD from "./assets/Album-Covers/DOD.jpg";
import WMO from "./assets/Album-Covers/WMO.jpg";
import Met from "./assets/Album-Covers/KEA.jpg";
import AB from "./assets/Album-Covers/AB.jpg";
import tool from "./assets/Album-Covers/Tool.png";
import goj from "./assets/Album-Covers/MTS.jpg";
import sigh from "./assets/Album-Covers/goh-ka.jpg";

function Calendar() {
    const navigate = useNavigate();
    const aboutRef = useRef<HTMLElement>(null);

    return (
        <div id="background">

            <header id="page-header">
                <button id="back-button" className="header-btn" onClick={() => navigate("/")}>
                    Back to Today
                </button>
                <button id="about-button" className="header-btn" onClick={() => navigate("/about")}>
                    About
                </button>
            </header>

            <div id="calendar-title">
                <h1>Calendar</h1>
            </div>

            
            <section id="calendar-section">
                <div id="calendar">
                    <CalenderEntry title="12/01/31" img={sabbath} onClick={() => navigate("/sabbath1")} />
                    <CalenderEntry title="12/02/31" img={slayer} onClick={() => navigate("/reigninblood")} />
                    <CalenderEntry title="12/03/31" img={death} onClick={() => navigate("/death")} />
                    <CalenderEntry title="12/04/31" img={TT} onClick={() => navigate("/skourge")} />
                    <CalenderEntry title="12/05/31" img={SC} onClick={() => navigate("/priest")} />
                    <CalenderEntry title="12/06/31" img={Roots} onClick={() => navigate("/sepultura")} />
                    <CalenderEntry title="12/07/31" img={Sanshi} onClick={() => navigate("/ris")} />
                    <CalenderEntry title="12/08/31" img={BE} onClick={() => navigate("/conan")} />
                    <CalenderEntry title="12/09/31" img={inf} onClick={() => navigate("/TTD")} />
                    <CalenderEntry title="12/10/31" img={set} onClick={() => navigate("/bt")} />
                    <CalenderEntry title="12/11/31" img={WOJ} onClick={() => navigate("/hell")} />
                    <CalenderEntry title="12/12/31" img={LAD} onClick={() => navigate("/lad")} />
                    <CalenderEntry title="12/13/31" img={WZ} onClick={() => navigate("/ac")} />
                    <CalenderEntry title="12/14/31" img={SV} onClick={() => navigate("/joshy")} />
                    <CalenderEntry title="12/15/31" img={snot} onClick={() => navigate("/snot")} />
                    <CalenderEntry title="12/16/31" img={DOD} onClick={() => navigate("/ROD")} />
                    <CalenderEntry title="12/17/31" img={WMO} onClick={() => navigate("/fp")} />
                    <CalenderEntry title="12/18/31" img={Met} onClick={() => navigate("/kea")} />
                    <CalenderEntry title="12/19/31" img={AB} onClick={() => navigate("/ab")} />
                    <CalenderEntry title="12/20/31" img={tool} onClick={() => navigate("/tool")} />
                    <CalenderEntry title="12/21/31" img={goj} onClick={() => navigate("/gojira")} />
                    <CalenderEntry title="12/22/31" img={sigh} onClick={() => navigate("/")} />
                    <CalenderEntry title="12/23/31" img={mark} onClick={() => navigate("")} />
                    <CalenderEntry title="12/24/31" img={mark} onClick={() => navigate("")} />
                    <CalenderEntry title="12/25/31" img={mark} onClick={() => navigate("")} />
                    <CalenderEntry title="12/26/31" img={mark} onClick={() => navigate("")} />
                    <CalenderEntry title="12/27/31" img={mark} onClick={() => navigate("")} />
                    <CalenderEntry title="12/28/31" img={mark} onClick={() => navigate("")} />
                    <CalenderEntry title="12/29/31" img={mark} onClick={() => navigate("")} />
                    <CalenderEntry title="12/30/31" img={mark} onClick={() => navigate("")} />
                    <CalenderEntry title="12/31/31" img={mark} onClick={() => navigate("")} />
                </div>
            </section>

        </div>
    );
}

export default Calendar;