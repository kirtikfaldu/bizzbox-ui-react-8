import React from "react";
import { Container, Row, Col, ProgressBar } from "react-bootstrap";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaWhatsapp,
  FaTimes,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

import memberImg from "../assets/images/member1.jpg"; // replace with your image

const TeamMemberDetails = () => {
  return (
    <section className="team-details-section py-5">
      <Container>
        <Row className="align-items-start">
          
          {/* LEFT SIDE IMAGE */}
          <Col lg={5} className="text-center">
            <img src={memberImg} alt="Team Member" className="team-details-img" />
          </Col>

          {/* RIGHT SIDE DETAILS */}
          <Col lg={7}>
            <div className="team-info">

              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <h2 className="team-name">Savannah Nguyen</h2>
                  <p className="team-role">Marketing Manager</p>
                  <p className="team-desc">
                    Savannah is a results-driven Marketing Manager with over 10 years
                    of experience in developing and executing innovative marketing 
                    strategies. With a strong background in data analysis and market
                    research, she excels at driving brand awareness.
                  </p>
                </div>

                {/* SOCIAL ICONS */}
                <div className="social-icons">
                  <span><FaFacebookF /></span>
                  <span><FaLinkedinIn /></span>
                  <span><FaWhatsapp /></span>
                  <span><FaTimes /></span>
                </div>
              </div>

              {/* CONTACT INFO */}
              <div className="contact-info mt-3">
                <p><FaEnvelope className="icon" /> BizBox@example.com</p>
                <p><FaPhone className="icon" /> +919055555781</p>
              </div>

              {/* SKILLS */}
              <h5 className="skills-title mt-4">Expertise & Skills</h5>

              <div className="skills-box p-4 mt-3">

                {/* Skill 1 */}
                <div className="skill-item mb-4">
                  <div className="d-flex justify-content-between">
                    <span>Strategic Planning</span>
                    <span className="skill-badge">75%</span>
                  </div>
                  <ProgressBar now={75} className="skill-bar" />
                </div>

                {/* Skill 2 */}
                <div className="skill-item mb-4">
                  <div className="d-flex justify-content-between">
                    <span>Data Analysis</span>
                    <span className="skill-badge">80%</span>
                  </div>
                  <ProgressBar now={80} className="skill-bar" />
                </div>

                {/* Skill 3 */}
                <div className="skill-item">
                  <div className="d-flex justify-content-between">
                    <span>Communication</span>
                    <span className="skill-badge">90%</span>
                  </div>
                  <ProgressBar now={90} className="skill-bar" />
                </div>

              </div>
            </div>
          </Col>

        </Row>
      </Container>
    </section>
  );
};

export default TeamMemberDetails;
