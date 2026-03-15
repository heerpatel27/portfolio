import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I am an <b className="purple">Electronics and Communication Engineering student</b> 
              with strong interest in building intelligent hardware and embedded systems.

              <br />
              <br />
              I have experience working with
              <i>
                <b className="purple">
                  {" "}
                  C, C++, Python, Embedded C, and Verilog HDL
                </b>
              </i>
              — and I enjoy designing digital architectures and embedded applications.
              <br />
              <br />
              My primary areas of interest include developing
              <i>
                <b className="purple">
                 Digital System Designs, Embedded Systems, IoT Applications
                
                </b>
              </i>
              and exploring hardware-software integration.
              <br />
              <br />
              Whenever possible, I love building projects with
              <b className="purple"> ESP32 </b> and designing digital components like
              <i>
                <b className="purple">RAM, FIFO buffers, and CPU architectures</b>
                </i>
                using <b className="purple">Verilog HDL</b>
    
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
