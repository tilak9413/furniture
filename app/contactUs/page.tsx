'use client';

import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaClock } from 'react-icons/fa';

function ContactUsPage() {
    const [validated, setValidated] = useState(false);

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        const form = event.currentTarget;
        if (form.checkValidity() === false) {
            event.preventDefault();
            event.stopPropagation();
        }
        setValidated(true);
    };

    return (
        <div className="contact-page-wrapper">

            {/* 1. HERO SECTION */}
            <section className="position-relative py-5 bg-dark text-white d-flex align-items-center justify-content-center" style={{ minHeight: '40vh', overflow: 'hidden' }}>
                {/* Background Image Overlay */}
                <div
                    className="position-absolute top-0 start-0 w-100 h-100"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80')",
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        opacity: 0.4
                    }}
                ></div>

                <Container className="position-relative z-1 text-center">
                    <h5 className="text-warning text-uppercase letter-spacing-2 mb-3">Get in Touch</h5>
                    <h1 className="display-3 fw-bold serif-font mb-4">We'd Love to Hear From You</h1>
                    <p className="lead text-light opacity-75 mx-auto" style={{ maxWidth: '700px' }}>
                        Whether you have a question about our steel furniture, pricing, or custom designs, our team is ready to answer all your questions.
                    </p>
                </Container>
            </section>

            {/* 2. CONTACT CARDS */}
            <section className="py-5" style={{ marginTop: '-50px', position: 'relative', zIndex: 10 }}>
                <Container>
                    <Row className="g-4 justify-content-center">
                        {/* Card 1: Visit Us */}
                        <Col md={4}>
                            <Card className="h-100 border-0 shadow text-center py-4 contact-card">
                                <Card.Body>
                                    <div className="icon-box bg-light text-warning rounded-circle mx-auto mb-4 d-flex align-items-center justify-content-center" style={{ width: '70px', height: '70px' }}>
                                        <FaMapMarkerAlt size={28} />
                                    </div>
                                    <h5 className="fw-bold mb-3">Visit Showroom</h5>
                                    <p className="text-muted mb-0">
                                        123 Steel Street, Industrial Area<br />
                                        Furniture City, FC 45001
                                    </p>
                                </Card.Body>
                            </Card>
                        </Col>

                        {/* Card 2: Call Us */}
                        <Col md={4}>
                            <Card className="h-100 border-0 shadow text-center py-4 contact-card">
                                <Card.Body>
                                    <div className="icon-box bg-light text-warning rounded-circle mx-auto mb-4 d-flex align-items-center justify-content-center" style={{ width: '70px', height: '70px' }}>
                                        <FaPhoneAlt size={28} />
                                    </div>
                                    <h5 className="fw-bold mb-3">Call Us</h5>
                                    <p className="text-muted mb-2">Mon-Sat from 9am to 7pm</p>
                                    <a href="tel:9967745712" className="fs-5 fw-bold text-dark text-decoration-none hover-text-primary">
                                        +91 9967745712
                                    </a>
                                </Card.Body>
                            </Card>
                        </Col>

                        {/* Card 3: Email Us */}
                        <Col md={4}>
                            <Card className="h-100 border-0 shadow text-center py-4 contact-card">
                                <Card.Body>
                                    <div className="icon-box bg-light text-warning rounded-circle mx-auto mb-4 d-flex align-items-center justify-content-center" style={{ width: '70px', height: '70px' }}>
                                        <FaEnvelope size={28} />
                                    </div>
                                    <h5 className="fw-bold mb-3">Email Us</h5>
                                    <p className="text-muted mb-2">Drop us a line anytime!</p>
                                    <a href="mailto:krishikaindustries94@gmail.com" className="fs-5 fw-bold text-dark text-decoration-none hover-text-primary">
                                        krishikaindustries94@gmail.com
                                    </a>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* 3. FORM & MAP SECTION */}
            <section className="py-5 mb-5">
                <Container>
                    <Row className="g-5 align-items-center">

                        {/* Contact Form */}
                        <Col lg={7}>
                            <div className="pe-lg-5">
                                <div className="mb-4">
                                    <h2 className="fw-bold serif-font mb-2">Send Us a Message</h2>
                                    <p className="text-muted">
                                        Fill out the form below and we'll get back to you within 24 hours.
                                    </p>
                                </div>

                                <Form noValidate validated={validated} onSubmit={handleSubmit}>
                                    <Row>
                                        <Col md={6} className="mb-3">
                                            <Form.Group controlId="formName">
                                                <Form.Label className="fw-semibold text-muted small text-uppercase">Your Name</Form.Label>
                                                <Form.Control required type="text" placeholder="John Doe" size="lg" className="bg-light border-0" />
                                                <Form.Control.Feedback type="invalid">Please provide your name.</Form.Control.Feedback>
                                            </Form.Group>
                                        </Col>
                                        <Col md={6} className="mb-3">
                                            <Form.Group controlId="formEmail">
                                                <Form.Label className="fw-semibold text-muted small text-uppercase">Email Address</Form.Label>
                                                <Form.Control required type="email" placeholder="name@example.com" size="lg" className="bg-light border-0" />
                                                <Form.Control.Feedback type="invalid">Please provide a valid email.</Form.Control.Feedback>
                                            </Form.Group>
                                        </Col>
                                    </Row>

                                    <Row>
                                        <Col md={6} className="mb-3">
                                            <Form.Group controlId="formPhone">
                                                <Form.Label className="fw-semibold text-muted small text-uppercase">Phone Number</Form.Label>
                                                <Form.Control type="tel" placeholder="+1 (555) 000-0000" size="lg" className="bg-light border-0" />
                                            </Form.Group>
                                        </Col>
                                        <Col md={6} className="mb-3">
                                            <Form.Group controlId="formSubject">
                                                <Form.Label className="fw-semibold text-muted small text-uppercase">Subject</Form.Label>
                                                <Form.Control required type="text" placeholder="Inquiry about..." size="lg" className="bg-light border-0" />
                                                <Form.Control.Feedback type="invalid">Please provide a subject.</Form.Control.Feedback>
                                            </Form.Group>
                                        </Col>
                                    </Row>

                                    <Form.Group className="mb-4" controlId="formMessage">
                                        <Form.Label className="fw-semibold text-muted small text-uppercase">Message</Form.Label>
                                        <Form.Control required as="textarea" rows={5} placeholder="How can we help you?" className="bg-light border-0" />
                                        <Form.Control.Feedback type="invalid">Please enter a message.</Form.Control.Feedback>
                                    </Form.Group>

                                    <Button type="submit" variant="primary" size="lg" className="w-100 rounded-pill fw-bold shadow-sm d-flex align-items-center justify-content-center">
                                        Send Message <FaPaperPlane className="ms-2" />
                                    </Button>
                                </Form>
                            </div>
                        </Col>

                        {/* Info / Map Placeholder */}
                        <Col lg={5}>
                            <div className="bg-dark text-white rounded-4 p-5 h-100 position-relative overflow-hidden">
                                {/* Abstract Decoration */}
                                <div className="position-absolute bottom-0 end-0 opacity-10">
                                    <FaClock size={200} />
                                </div>

                                <h3 className="serif-font mb-4">Working Hours</h3>
                                <ul className="list-unstyled mb-5">
                                    <li className="d-flex justify-content-between border-bottom border-secondary py-3">
                                        <span>Monday - Friday</span>
                                        <span className="text-warning">9:00 AM - 7:00 PM</span>
                                    </li>
                                    <li className="d-flex justify-content-between border-bottom border-secondary py-3">
                                        <span>Saturday</span>
                                        <span className="text-warning">10:00 AM - 5:00 PM</span>
                                    </li>
                                    <li className="d-flex justify-content-between border-bottom border-secondary py-3">
                                        <span>Sunday</span>
                                        <span className="opacity-50">Closed</span>
                                    </li>
                                </ul>

                                <h3 className="serif-font mb-3">Find Us Here</h3>
                                {/* Map Image Placeholder */}
                                <div className="rounded overflow-hidden shadow-sm border border-secondary" style={{ height: '200px' }}>
                                    <iframe
                                        title="Google Map"
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509374!2d144.95373631531682!3d-37.817323442021234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d4c2b349649%3A0xb6899234e5614115!2sFlinders%20St%20Station!5e0!3m2!1sen!2s!4v1624523998567!5m2!1sen!2s"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        allowFullScreen
                                        loading="lazy"
                                    ></iframe>
                                </div>
                            </div>
                        </Col>
                    </Row>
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
        .contact-card {
            transition: transform 0.3s ease;
        }
        .contact-card:hover {
            transform: translateY(-5px);
        }
        .hover-text-primary {
            transition: color 0.2s ease;
        }
        .hover-text-primary:hover {
            color: #d63384 !important; /* Adjust based on your primary color, e.g., standard Bootstrap primary or custom */
        }
      `}</style>
        </div>
    );
}

export default ContactUsPage;
