import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I’m <span className="purple">Heer Patel</span>{" "}
            from <span className="purple">Ahemdabad, India</span>.
            <br />
            I’m currently pursuing a{" "}
            <span className="purple">B.Tech in Electronics and Communication Engineering</span> at{" "}
            <span className="purple">Pandit Deendayal Energy University</span>.
            <br />My instrests include <span className="purple">Embedded Systems</span>,
            <span className="purple">Digital System Design</span>, and
            <span className="purple">Verilog HDL based hardware development</span>.
            <br />
            <br />
            Outside of coding, I love engaging in activities that keep me
            creative and inspired:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Playing Games 🎮
            </li>
            <li className="about-activity">
              <ImPointRight /> Cooking and Baking 🍳
            </li>
            <li className="about-activity">
              <ImPointRight /> Traveling and Exploring New Places 🌍
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Strive to build things that make a difference!"{" "}
          </p>
          <footer className="blockquote-footer">Heer</footer>
        </blockquote>

      </Card.Body>
    </Card>
  );
}

export default AboutCard;
