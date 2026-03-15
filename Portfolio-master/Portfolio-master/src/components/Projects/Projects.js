import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import homeAutomation from "../../Assets/Projects/homeAutomation.jpeg";
import cpuDesign from "../../Assets/Projects/cpuDesign.jpeg";
import lineFollower from "../../Assets/Projects/lineFollower.jpeg";
import ram from "../../Assets/Projects/ram.jpeg";
import fifo from "../../Assets/Projects/fifo.jpeg";
function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={ram}
              isBlog={false}
              title="Single-Port & Dual-Port RAM Design"
              description="Designed and verified RAM architectures using Verilog HDL with synchronous read/write operations and testbench simulation."
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={fifo}
              isBlog={false}
              title="Parameterized Synchronous FIFO"
              description="Developed a parameterized synchronous FIFO memory using Verilog HDL with configurable depth and data width. Implemented pointer-based circular buffering, full and empty flag generation, and overflow/underflow protection."
  
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={lineFollower}
              isBlog={false}
              title="ESP32 Multi-Car Wireless Control System"
              description="Designed distributed robotic platforms using ESP32 and ESP-NOW communication. Implemented master-to-multi-slave wireless architecture and integrated motor drivers for motion control."
                          
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={homeAutomation}
              isBlog={false}
              title="Gesture-Controlled IoT Automation"
              description="Implemented real-time gesture detection using Python and controlled lighting and motor systems through MQTT-based IoT communication."
  
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={cpuDesign}
              isBlog={false}
              title="16-Bit CPU Design (Morris Mano Architecture)"
              description="Designed a complete 16-bit CPU architecture using Logisim. Implemented ALU, registers, bus architecture, and hardwired control unit."
             />
          </Col>

         
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
