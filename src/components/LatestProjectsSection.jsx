import React from "react";
import { Container, Row, Col } from "react-bootstrap";

// Images
import p1 from "../assets/images/project1.jpg";
import p2 from "../assets/images/project2.jpg";
import p3 from "../assets/images/project3.jpg";
import p4 from "../assets/images/project4.jpg";

const LatestProjectsSection = () => {
  return (
    <section className="latest-projects-section py-5">
      <Container>
        {/* Header */}
        <div className="text-center mb-5">
          <h2 className="projects-title">Latest Projects</h2>
          <p className="projects-sub">
            Discover how our team has successfully delivered innovative solutions.
          </p>
        </div>

        {/* Projects Grid */}
        <Row className="g-4">
          
          {/* Project 1 */}
          <Col lg={6}>
            <div className="project-card">
              <img src={p1} className="project-img" alt="" />
              <div className="project-content">
                <span className="project-badge">InnovateConsult</span>
                <h4 className="project-title">Email Marketing Automation</h4>
                <p className="project-desc">
                  Implemented a robust email marketing automation system for FitLife,
                  boosting customer retention and increasing conversion rates.
                </p>
              </div>
            </div>
          </Col>

          {/* Project 2 */}
          <Col lg={6}>
            <div className="project-card">
              <img src={p2} className="project-img" alt="" />
              <div className="project-content">
                <span className="project-badge">Vantage Solutions</span>
                <h4 className="project-title">Brand Evolution 360</h4>
                <p className="project-desc">
                  A comprehensive rebranding project involving brand identity
                  development, positioning, and market direction.
                </p>
              </div>
            </div>
          </Col>

          {/* Project 3 */}
          <Col lg={6}>
            <div className="project-card">
              <img src={p3} className="project-img" alt="" />
              <div className="project-content">
                <span className="project-badge">NextGen Advisors</span>
                <h4 className="project-title">Digital Marketing Campaign</h4>
                <p className="project-desc">
                  A strategic social media campaign aimed at building
                  eco-conscious brand awareness and community engagement.
                </p>
              </div>
            </div>
          </Col>

          {/* Project 4 */}
          <Col lg={6}>
            <div className="project-card">
              <img src={p4} className="project-img" alt="" />
              <div className="project-content">
                <span className="project-badge">Greentech solution</span>
                <h4 className="project-title">Social Media Strategy</h4>
                <p className="project-desc">
                  A strategic media campaign for GreenTech Solutions to build
                  brand awareness and drive eco-conscious engagement.
                </p>
              </div>
            </div>
          </Col>

        </Row>
      </Container>
    </section>
  );
};

export default LatestProjectsSection;
