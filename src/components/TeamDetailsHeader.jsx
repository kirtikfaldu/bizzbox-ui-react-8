import React from "react";
import { Container, Row, Col, Breadcrumb } from "react-bootstrap";

const TeamDetailsHeader = () => {
  return (
    <section
      className="py-5"
      style={{ background: "#FFF8E6" }} // same light cream background
    >
      <Container>
        {/* Breadcrumb */}
        <Breadcrumb>
          <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
          <Breadcrumb.Item href="#">Team</Breadcrumb.Item>
          <Breadcrumb.Item active>Team Details</Breadcrumb.Item>
        </Breadcrumb>

        {/* Heading + Subtitle */}
        <Row className="text-center mt-4">
          <Col lg={12}>
            <h1 className="fw-bold">
              Team <span style={{ color: "#1daadf" }}>Details</span>
            </h1>

            <p className="mt-3 text-muted" style={{ fontSize: "15px" }}>
              A dedicated team of professionals committed to driving your business
              success through innovative solutions and industry expertise.
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default TeamDetailsHeader;
