'use client';

import React from 'react';
import { Container, Row, Col, Form, Button, InputGroup } from 'react-bootstrap';
import { 
  FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, 
  FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaArrowUp 
} from 'react-icons/fa';

const Footer = () => {
  
  // simple scroll to top function
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-dark text-light pt-5 position-relative">
      
      {/* 1. UPPER FOOTER SECTION */}
      <Container className="pb-5">
        <Row className="g-4">
          
          {/* COLUMN 1: Brand & About */}
          <Col lg={4} md={6}>
            <div className="mb-4">
              <h3 className="fw-bold text-white mb-3">
                Steel<span style={{ color: '#e2ad1a' }}>Dash</span>
              </h3>
              <p className="text-secondary small lh-lg">
                Crafting timeless steel furniture since 2003. We specialize in high-gauge, 
                rust-proof almirahs, ergonomic office desks, and industrial storage solutions. 
                Strength meets elegance in every weld.
              </p>
            </div>
            {/* Social Icons */}
            <div className="d-flex gap-2">
              {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map((Icon, i) => (
                <a key={i} href="#" className="social-btn d-flex align-items-center justify-content-center rounded-circle text-white text-decoration-none transition-all">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </Col>

          {/* COLUMN 2: Quick Links */}
          <Col lg={2} md={6} xs={6}>
            <h6 className="fw-bold text-white text-uppercase mb-4" style={{ letterSpacing: '1px' }}>Shop</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small text-secondary">
              {['New Arrivals', 'Best Sellers', 'Office Furniture', 'Home Decor', 'Sale'].map((item) => (
                <li key={item}>
                  <a href="#" className="footer-link text-decoration-none transition-all">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </Col>

          {/* COLUMN 3: Support */}
          <Col lg={2} md={6} xs={6}>
            <h6 className="fw-bold text-white text-uppercase mb-4" style={{ letterSpacing: '1px' }}>Support</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small text-secondary">
              {['Track Order', 'Warranty Policy', 'Return & Exchange', 'Steel Care Guide', 'Contact Us'].map((item) => (
                <li key={item}>
                  <a href="#" className="footer-link text-decoration-none transition-all">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </Col>

          {/* COLUMN 4: Contact & Newsletter */}
          <Col lg={4} md={6}>
            <h6 className="fw-bold text-white text-uppercase mb-4" style={{ letterSpacing: '1px' }}>Stay Connected</h6>
            
            {/* Contact Details */}
            <ul className="list-unstyled text-secondary small mb-4">
              <li className="mb-2 d-flex align-items-start">
                <FaMapMarkerAlt className="me-2 mt-1" style={{ color: '#e2ad1a' }} />
                <span>123 Industrial Area, Steel City, Sector 5, India - 400001</span>
              </li>
              <li className="mb-2 d-flex align-items-center">
                <FaPhoneAlt className="me-2" style={{ color: '#e2ad1a' }} />
                <span>+91 98765 43210</span>
              </li>
              <li className="d-flex align-items-center">
                <FaEnvelope className="me-2" style={{ color: '#e2ad1a' }} />
                <span>support@steeldash.com</span>
              </li>
            </ul>

            {/* Newsletter Input */}
            <div>
              <p className="text-white small fw-bold mb-2">Subscribe for latest designs</p>
              <InputGroup>
                <Form.Control
                  placeholder="Your Email Address"
                  aria-label="Your Email Address"
                  className="bg-dark text-white border-secondary shadow-none"
                  style={{ fontSize: '0.9rem' }}
                />
                <Button variant="primary" style={{ backgroundColor: '#e2ad1a', borderColor: '#e2ad1a', color: '#000' }}>
                  <FaPaperPlane />
                </Button>
              </InputGroup>
            </div>
          </Col>

        </Row>
      </Container>

      {/* 2. BOTTOM COPYRIGHT BAR */}
      <div className="border-top border-secondary py-3" style={{ borderColor: 'rgba(255,255,255,0.1) !important' }}>
        <Container className="d-flex flex-column flex-md-row justify-content-between align-items-center">
          <p className="small text-secondary mb-2 mb-md-0">
            &copy; {new Date().getFullYear()} SteelDash Furniture. All Rights Reserved.
          </p>
          <div className="d-flex gap-3 small text-secondary">
            <a href="#" className="text-decoration-none footer-link">Privacy Policy</a>
            <a href="#" className="text-decoration-none footer-link">Terms of Service</a>
          </div>
        </Container>
      </div>

      {/* 3. SCROLL TO TOP BUTTON (Floating) */}
      <button 
        onClick={scrollToTop}
        className="position-absolute bottom-0 end-0 m-4 rounded-circle border-0 d-flex align-items-center justify-content-center shadow-lg"
        style={{ width: '50px', height: '50px', backgroundColor: '#e2ad1a', color: '#000', zIndex: 10 }}
      >
        <FaArrowUp />
      </button>

      {/* --- CSS STYLING --- */}
      <style jsx>{`
        /* Link Hover Effect */
        .footer-link {
          color: #a0a0a0; /* Secondary Text Color */
          transition: color 0.3s ease, padding-left 0.3s ease;
        }
        .footer-link:hover {
          color: #e2ad1a !important; /* Gold */
          padding-left: 5px; /* Subtle slide effect */
        }

        /* Social Button Styling */
        .social-btn {
          width: 36px;
          height: 36px;
          background-color: rgba(255,255,255,0.1);
        }
        .social-btn:hover {
          background-color: #e2ad1a;
          color: #000 !important;
          transform: translateY(-3px);
        }

        /* Input Placeholder Color */
        .form-control::placeholder {
          color: #6c757d;
        }
        .form-control:focus {
          border-color: #e2ad1a;
        }
      `}</style>
    </footer>
  );
}

export default Footer;