'use client'
import React from 'react';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import { FaHome, FaShoppingBag, FaInfoCircle, FaPhoneAlt, FaStar } from 'react-icons/fa';

const Header = () => {
  return (
    <>
      {/* 1. TOP BAR: Small informative strip above the main menu */}
      <div className="bg-light py-1 border-bottom">
        <Container className="d-flex justify-content-between align-items-center">
          <small className="text-muted text-sm">
            <FaStar className="text-primary me-1" />
            Welcome to our store! We are open 24/7
          </small>
          <small className="text-muted text-sm fw-bold">
            Need Help? Email us at krishikaindustries94@gmail.com
          </small>
        </Container>
      </div>

      {/* 2. MAIN NAVBAR */}
      <Navbar bg="white" expand="lg" className=" py-3" sticky="top">
        <Container>
          {/* Brand Logo with Gold Accent */}
          <Navbar.Brand href="/" className="fw-bold fs-4 d-flex align-items-center">
            Krishika<span className="text-primary">industries</span>
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="navbar-nav" className="border-0 shadow-none" />

          <Navbar.Collapse id="navbar-nav">
            <Nav className="mx-auto fw-medium">
              {/* Custom Hover Link Style */}
              {[
                { label: 'Home', href: '/', icon: <FaHome className="me-1 text-primary" /> },
                { label: 'About', href: '/aboutUs', icon: <FaInfoCircle className="me-1 text-primary" /> },
                { label: 'Contact', href: '/contactUs', icon: <FaPhoneAlt className="me-1 text-primary" /> }
              ].map((item, index) => (
                <Nav.Link
                  key={index}
                  href={item.href}
                  className="mx-3 d-flex align-items-center position-relative nav-hover-effect"
                  style={{ transition: 'color 0.3s ease' }}
                >
                  {item.icon}
                  {item.label}
                </Nav.Link>
              ))}
            </Nav>

            {/* 3. CALL ACTION BUTTON */}
            <div className="d-flex align-items-center mt-3 mt-lg-0">
              <Button
                href="tel:9967745712"
                // Removed 'variant="primary"' to use your custom 'bg-primary' class
                className="bg-primary border-0 rounded-pill px-4 py-2 d-flex align-items-center shadow-sm btn-hover-effect"
                style={{ transition: 'transform 0.2s' }}
              >
                <div className="bg-white rounded-circle p-1 me-2 d-flex align-items-center justify-content-center" style={{ width: '24px', height: '24px' }}>
                  <FaPhoneAlt className="text-primary" size={12} />
                </div>
                {/* Applied your text-sm class here */}
                <span className="fw-bold text-dark text-sm">+91 9967745712</span>
              </Button>
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}

export default Header;