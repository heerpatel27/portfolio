import React from "react";
import { Col, Row } from "react-bootstrap";
import C from "../../Assets/TechIcons/C++.svg";
import Python from "../../Assets/TechIcons/Python.svg";
import Logism from "../../Assets/TechIcons/logisim.png";
import ESP32 from "../../Assets/TechIcons/ESP32.png";
import Aurdino from "../../Assets/TechIcons/aurdino.png";
import EmbeddedC from "../../Assets/TechIcons/embeddedc.png";
import Matlab from "../../Assets/TechIcons/matlab.png";
import Proteus from "../../Assets/TechIcons/proteus.png";
import Verilog from "../../Assets/TechIcons/verilog.png";



function Techstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      <Col xs={4} md={2} className="tech-icons">
        <img src={C} alt="C++" />
        <div className="tech-icons-text">C++</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={Python} alt="Python" />
        <div className="tech-icons-text">Python</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={Verilog} alt="Verilog HDL" />
        <div className="tech-icons-text">Verilog HDL</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={EmbeddedC} alt="Embedded C" />
        <div className="tech-icons-text">Embedded C</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={ESP32} alt="ESP32" />
        <div className="tech-icons-text">ESP32</div>
      </Col>
      
      <Col xs={4} md={2} className="tech-icons">
        <img src={Aurdino} alt="Aurdino" />
        <div className="tech-icons-text">Arduino</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={Matlab} alt="MATLAB" />
        <div className="tech-icons-text">MATLAB</div>
      </Col>

      <Col xs={4} md={2} className="tech-icons">
        <img src={Proteus} alt="Proteus" />
        <div className="tech-icons-text">Proteus</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={Logism} alt="logisim" />
        <div className="tech-icons-text">Logisim</div>
      </Col>
     

    
    </Row>
  );
}

export default Techstack;
