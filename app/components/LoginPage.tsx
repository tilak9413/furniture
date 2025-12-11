'use client';

import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, InputGroup, Card } from 'react-bootstrap';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import Link from 'next/link';

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="login-page-wrapper overflow-hidden" style={{ minHeight: '100vh', backgroundColor: '#f8f5f2' }}>
      <Container fluid className="p-0 h-100">
        <Row className="g-0 h-100">
          <Col lg={{ span: 6, order: 'last' }} className="image-column position-relative">
            <div 
              className="bg-image h-100 w-100"
              style={{ 
                // Using a similar warm, interior design image
                backgroundImage: 'url("https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=2032&auto=format&fit=crop")',
                backgroundSize: 'cover',
                backgroundPosition: 'center center',
                minHeight: '300px' // Minimum height for mobile view
              }}
            >
              {/* Optional Overlay to ensure text readability if you add text over image later */}
              <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-10 d-lg-none"></div>
            </div>
          </Col>

          {/* --- COLUMN 2: FORM SECTION (Bottom on Mobile, Left on Desktop) --- */}
          <Col lg={6} className="form-column d-flex align-items-center justify-content-center bg-white">
            <div className="form-container p-4 p-md-5 w-100" style={{ maxWidth: '550px' }}>
              
              {/* Header */}
              <div className="mb-5">
                {/* Optional Brand Logo here */}
                {/* <h3 className="fw-bold text-primary mb-4"><RiGalleryFill className="me-2"/>SteelDash</h3> */}
                <h1 className="fw-bold display-5" style={{ color: '#4a3f35' }}>Login</h1>
                <p className="text-muted">Welcome back! Please enter your details.</p>
              </div>

              {/* Form */}
              <Form>
                {/* Email Input */}
                <Form.Group className="mb-4" controlId="formBasicEmail">
                  <Form.Label className="fw-semibold small">Email</Form.Label>
                  <InputGroup className="input-group-flat rounded-3 overflow-hidden">
                    <InputGroup.Text className="bg-light border-0 ps-3 text-muted">
                      <FiMail size={18} />
                    </InputGroup.Text>
                    <Form.Control 
                      type="email" 
                      placeholder="Type your email" 
                      className="bg-light border-0 py-2 shadow-none" 
                    />
                  </InputGroup>
                </Form.Group>

                {/* Password Input */}
                <Form.Group className="mb-4" controlId="formBasicPassword">
                  <Form.Label className="fw-semibold small">Password</Form.Label>
                  <InputGroup className="input-group-flat rounded-3 overflow-hidden">
                    <InputGroup.Text className="bg-light border-0 ps-3 text-muted">
                      <FiLock size={18} />
                    </InputGroup.Text>
                    <Form.Control 
                      type={showPassword ? "text" : "password"} 
                      placeholder="Type your password" 
                      className="bg-light border-0 py-2 shadow-none"
                    />
                    {/* Password Visibility Toggle */}
                    <InputGroup.Text 
                      className="bg-light border-0 pe-3 text-muted cursor-pointer"
                      onClick={togglePasswordVisibility}
                    >
                      {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                    </InputGroup.Text>
                  </InputGroup>
                </Form.Group>

                {/* Options Row */}
                <div className="d-flex justify-content-between align-items-center mb-4 small">
                  <Form.Check 
                    type="checkbox"
                    id="remember-me"
                    label="Remember me"
                    className="custom-checkbox"
                  />
                  <Link href="/forgot-password" style={{ color: '#4a3f35' }} className="text-decoration-none fw-semibold">
                    Forgot password?
                  </Link>
                </div>

                {/* Login Button */}
                <Button 
                  variant="primary" // Uses your predefined gold/orange color
                  size="lg"
                  className="w-100 rounded-3 mb-4 border-0 fw-bold py-3 btn-hover-effect"
                  style={{ backgroundColor: '#e2ad1a', color: '#000' }}
                >
                  Log in
                </Button>

                {/* Divider */}
                <div className="position-relative text-center mb-4">
                  <hr className="text-muted opacity-25" />
                  <span className="position-absolute top-50 start-50 translate-middle px-3 bg-white text-muted small">
                    Or
                  </span>
                </div>

                {/* Google Button */}
                <Button 
                  variant="light" 
                  size="lg"
                  className="w-100 rounded-3 border-0 fw-bold py-3 d-flex align-items-center justify-content-center gap-2 btn-google-hover"
                  style={{ backgroundColor: '#f0ece6', color: '#4a3f35' }}
                >
                  <FcGoogle size={24} />
                  Sign in with Google
                </Button>

              </Form>
              
              {/* Sign Up Link */}
              <p className="text-center mt-5 text-muted small">
                Don't have an account? {' '}
                <Link href="/signup" className="fw-bold text-decoration-none" style={{ color: '#e2ad1a' }}>
                  Sign up for free
                </Link>
              </p>

            </div>
          </Col>

        </Row>
      </Container>
    </div>
  );
};

export default LoginPage;