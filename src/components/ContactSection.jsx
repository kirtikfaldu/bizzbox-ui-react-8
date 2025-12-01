import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

const ContactSection = () => {
  return (
    <section className="contact-section py-5">
      <Container>

        {/* Title */}
        <div className="text-center mb-5">
          <h2 className="fw-bold">Get in Touch with Us</h2>
          <p className="text-muted">
            Whether you have a question, need assistance, or want to learn more about our services, 
            our team is ready to assist.
          </p>
        </div>

        {/* Cards */}
        <Row className="g-4">
          {/* Support */}
          <Col lg={3} md={6}>
            <div className="contact-card p-4 rounded-4 shadow-sm bg-white text-center">
              <div className="icon-box mb-3">
                <FaUser size={28} className="text-primary" />
              </div>
              <h5 className="fw-semibold">Support</h5>
              <p className="text-muted small">Speak to our friendly team</p>
              <p className="fw-medium">Support@example.com</p>
            </div>
          </Col>

          {/* Email */}
          <Col lg={3} md={6}>
            <div className="contact-card p-4 rounded-4 shadow-sm bg-white text-center">
              <div className="icon-box mb-3">
                <FaEnvelope size={28} className="text-primary" />
              </div>
              <h5 className="fw-semibold">Email</h5>
              <p className="text-muted small">We’re here to help you</p>
              <p className="fw-medium">BizBox@example.com</p>
            </div>
          </Col>

          {/* Call */}
          <Col lg={3} md={6}>
            <div className="contact-card p-4 rounded-4 shadow-sm bg-white text-center">
              <div className="icon-box mb-3">
                <FaPhone size={28} className="text-primary" />
              </div>
              <h5 className="fw-semibold">Call us</h5>
              <p className="text-muted small">We’re here to help you</p>
              <p className="fw-medium">+919055555781</p>
            </div>
          </Col>

          {/* Visit */}
          <Col lg={3} md={6}>
            <div className="contact-card p-4 rounded-4 shadow-sm bg-white text-center">
              <div className="icon-box mb-3">
                <FaMapMarkerAlt size={28} className="text-primary" />
              </div>
              <h5 className="fw-semibold">Visit us</h5>
              <p className="text-muted small">Visit our company</p>
              <p className="fw-medium">
                2118 Thornridge Cir. Syracuse, <br /> Connecticut 35624
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default ContactSection;
