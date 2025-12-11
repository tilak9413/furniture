'use client';

import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { FaHammer, FaPencilRuler, FaFingerprint, FaArrowRight } from 'react-icons/fa';

function AboutPage() {
  return (
    <div className="about-page-wrapper">

      {/* 1. HERO SECTION */}
      <section className="py-5 bg-dark text-white text-center">
        <Container>
          <Row className="justify-content-center">
            <Col md={10} lg={8}>
              <h5 className="text-warning text-uppercase letter-spacing-2">Welcome to Stell Furniture</h5>
              <h1 className="display-4 fw-bold serif-font mb-3">Forging Steel into Timeless Art</h1>
              <p className="lead text-light opacity-75">
                Where industrial strength meets bespoke elegance. Handcrafted designs for those who dare to be different.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* 2. MAIN STORY SECTION */}
      <section className="py-5">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={6}>
              {/* Using the generated worker image */}
              <div className="position-relative">
                <img
                  src="http://googleusercontent.com/image_generation_content/0"
                  alt="Worker crafting steel furniture"
                  className="img-fluid rounded shadow-lg"
                />
                <div className="bg-warning position-absolute bottom-0 start-0 p-4 rounded-end shadow" style={{ maxWidth: '200px' }}>
                  <h2 className="fw-bold m-0">100%</h2>
                  <small className="fw-bold">Handcrafted</small>
                </div>
              </div>
            </Col>

            <Col lg={6}>
              <h2 className="fw-bold mb-4 serif-font">We Don't Just Manufacture.<br />We Create.</h2>
              <p className="text-muted">
                At <strong>Stell Furniture</strong>, we believe that furniture should be more than just functional—it should be a statement. In a world of mass-produced items, we stand apart by offering unique steel sets that define character.
              </p>
              <p className="text-muted">
                Our philosophy is simple: <strong>Make it by hand.</strong> When a customer needs a design that makes a difference, we go to the drawing board and the welding table. We forge raw steel into sophisticated shapes, ensuring that no two pieces are exactly alike.
              </p>
              <Button variant="outline-dark" className="mt-3 rounded-pill px-4">
                View Our Collections
              </Button>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <Row className="text-center justify-content-center">
            <Col md={8}>
              <h3 className="serif-font fw-bold mb-4">Get In Touch</h3>
              <div className="d-flex justify-content-center gap-5 flex-wrap">
                <div className="d-flex align-items-center">
                  <div className="bg-warning rounded-circle p-3 me-3 text-dark">
                    <FaPencilRuler size={20} />
                    {/* Reusing existing icon, ideally Phone */}
                  </div>
                  <div className="text-start">
                    <h6 className="fw-bold m-0">Call Us</h6>
                    <p className="m-0 text-muted">+91 9967745712</p>
                  </div>
                </div>
                <div className="d-flex align-items-center">
                  <div className="bg-warning rounded-circle p-3 me-3 text-dark">
                    <FaHammer size={20} />
                    {/* Reusing existing icon, ideally Email */}
                  </div>
                  <div className="text-start">
                    <h6 className="fw-bold m-0">Email Us</h6>
                    <p className="m-0 text-muted">krishikaindustries94@gmail.com</p>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* 3. SLIM BANNER (Based on your 110px height request) */}
      <section className="my-5 w-100">
        <div
          className="w-100 d-flex align-items-center justify-content-center bg-light"
          style={{
            height: "110px",
            backgroundImage: "url('https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=1920&q=80')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed'
          }}
        >
          <div className="bg-dark bg-opacity-75 w-100 h-100 d-flex align-items-center justify-content-center">
            <h3 className="text-white m-0 text-uppercase letter-spacing-2" style={{ fontSize: '1.5rem' }}>
              Custom Design • Premium Steel • Lifetime Quality
            </h3>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US (Icons) */}
      <section className="py-5 bg-white">
        <Container>
          <div className="text-center mb-5">
            <h2 className="fw-bold serif-font">Why Choose Stell Furniture?</h2>
            <p className="text-muted">The difference lies in the details.</p>
          </div>

          <Row className="g-4">
            {/* Feature 1 */}
            <Col md={4}>
              <Card className="h-100 border-0 shadow-sm text-center p-4 hover-card">
                <Card.Body>
                  <div className="icon-box bg-dark text-warning rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px' }}>
                    <FaPencilRuler size={24} />
                  </div>
                  <Card.Title className="fw-bold">Custom Customization</Card.Title>
                  <Card.Text className="text-muted small">
                    You have a vision? We build it. We specialize in custom fabrication based entirely on your specific space and design needs.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            {/* Feature 2 */}
            <Col md={4}>
              <Card className="h-100 border-0 shadow-sm text-center p-4 hover-card">
                <Card.Body>
                  <div className="icon-box bg-dark text-warning rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px' }}>
                    <FaHammer size={24} />
                  </div>
                  <Card.Title className="fw-bold">Handmade Precision</Card.Title>
                  <Card.Text className="text-muted small">
                    Machine-made lacks soul. Our skilled artisans cut, weld, and finish every joint by hand, ensuring durability and a unique touch.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            {/* Feature 3 */}
            <Col md={4}>
              <Card className="h-100 border-0 shadow-sm text-center p-4 hover-card">
                <Card.Body>
                  <div className="icon-box bg-dark text-warning rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px' }}>
                    <FaFingerprint size={24} />
                  </div>
                  <Card.Title className="fw-bold">Unique Sets</Card.Title>
                  <Card.Text className="text-muted small">
                    We create distinct design sets that transform interiors. From industrial lofts to modern offices, our steel furniture stands out.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* 5. CTA SECTION */}
      <section className="py-5">
        <Container className="bg-dark text-white rounded-4 p-5 text-center">
          <h2 className="serif-font mb-3">Have a Custom Project in Mind?</h2>
          <p className="mb-4 text-light opacity-75" style={{ maxWidth: '600px', margin: '0 auto' }}>
            Whether it's a single statement chair or a full office fit-out, our team is ready to bring your sketch to reality.
          </p>
          <Button variant="warning" size="lg" className="rounded-pill fw-bold px-5">
            Contact Us Today <FaArrowRight className="ms-2" />
          </Button>
        </Container>
      </section>

      {/* Internal CSS */}
      <style jsx global>{`
        .serif-font {
            font-family: 'Merriweather', serif;
        }
        .letter-spacing-2 {
            letter-spacing: 2px;
        }
        .hover-card {
            transition: transform 0.3s ease;
        }
        .hover-card:hover {
            transform: translateY(-5px);
        }
      `}</style>
    </div>
  )
}

export default AboutPage;