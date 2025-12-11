'use client'

import React from 'react';
import { Container, Row, Col, Accordion } from 'react-bootstrap';

const WhyChooseUs = () => {
  // Data for the Accordion - Specific to Steel Furniture Benefits
  const accordionData = [
    {
      eventKey: "0",
      title: "Unmatched Durability & Longevity",
      content: "Steel is inherently strong and resistant to wear and tear. Unlike wood, it is immune to termites, pests, and warping. Our furniture is built to last for generations, making it a smart, long-term investment for your home or office."
    },
    {
      eventKey: "1",
      title: "Modern Aesthetics & Sleek Design",
      content: "Forget the bulky steel furniture of the past. Our collection features contemporary designs with clean lines, premium powder-coated finishes, and elegant colors that blend seamlessly with modern interior decor."
    },
    {
      eventKey: "2",
      title: "Low Maintenance & Hygiene",
      content: "Steel furniture is incredibly easy to maintain. A simple wipe-down is all it takes to keep it looking new. Its non-porous surface resists stains and does not harbor bacteria, making it a hygienic choice for kitchens and workplaces."
    },
    {
      eventKey: "3",
      title: "Eco-Friendly & Sustainable Solution",
      content: "We care about the planet. Steel is one of the most recycled materials in the world. By choosing our products, you are opting for a sustainable and environmentally responsible furniture solution."
    }
  ];

  return (
    <section className="why-choose-us-section">
      <Container fluid className="p-0">
        <Row className="g-0">
          {/* --- LEFT COLUMN: Image Section --- */}
          <Col lg={6} className="image-column">
            {/* A high-quality image of modern steel furniture in a nice setting */}
            <img 
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=2032&auto=format&fit=crop" 
              alt="Modern Steel Office Furniture" 
              className="w-100 h-100 object-fit-cover"
            />
          </Col>

          {/* --- RIGHT COLUMN: Content Section --- */}
          <Col lg={6} className="content-column bg-light d-flex align-items-center">
            <div className="content-wrapper p-5">
              
              {/* Section Title & Intro */}
              <div className="mb-5">
                <h2 className="display-5 fw-bold font-serif mb-3">Why Choose Us</h2>
                <p className="text-muted lead" style={{ maxWidth: '600px' }}>
                  Welcome to our world of premium steel furniture, where strength meets style! 
                  We believe in providing robust solutions that don't compromise on aesthetics, 
                  transforming your space with enduring elegance.
                </p>
              </div>

              {/* Accordion Component */}
              <Accordion defaultActiveKey="0" flush className="custom-accordion">
                {accordionData.map((item) => (
                  <Accordion.Item eventKey={item.eventKey} key={item.eventKey} className="bg-transparent border-bottom border-secondary-subtle">
                    <Accordion.Header className="py-2">
                      <span className="fw-bold fs-5 font-serif">{item.title}</span>
                    </Accordion.Header>
                    <Accordion.Body className="text-muted pb-4" style={{ lineHeight: '1.7' }}>
                      {item.content}
                    </Accordion.Body>
                  </Accordion.Item>
                ))}
              </Accordion>

            </div>
          </Col>
        </Row>
      </Container>

      {/* --- Internal CSS for Styling --- */}
      <style jsx global>{`
        /* Ensure the section takes full height on large screens for visual balance */
        @media (min-width: 992px) {
            .image-column, .content-column {
                min-height: 700px;
            }
        }
        
        /* Typography Tweaks to match reference */
        .font-serif {
            font-family: 'Merriweather', 'Georgia', serif; /* Example serif font */
        }

        /* Custom Accordion Styling */
        .custom-accordion .accordion-button {
            background-color: transparent !important;
            box-shadow: none !important;
            padding-left: 0;
            color: var(--bs-dark);
        }

        /* Styling the opened state */
        .custom-accordion .accordion-button:not(.collapsed) {
            color: #e2ad1a !important; /* Your gold brand color */
        }

        /* Customizing the arrow icon */
        .custom-accordion .accordion-button::after {
            filter: grayscale(100%); /* Make default blue arrow grey */
            transition: transform 0.3s ease;
        }
        
        .custom-accordion .accordion-button:not(.collapsed)::after {
             /* Optional: You could replace this with a custom gold icon if desired */
             filter: none; /* Or apply a gold filter here */
        }
      `}</style>
    </section>
  );
}

export default WhyChooseUs;