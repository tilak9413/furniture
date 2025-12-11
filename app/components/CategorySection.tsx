'use client'

import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

// 1. DATA: Your specific Steel Furniture Categories
const categoryData = [
  {
    id: 1,
    name: "Steel Almirah / Wardrobe",
    count: "45+ Items",
    // Placeholder image resembling a steel wardrobe
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=1974&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Office Tables & Desks",
    count: "30+ Items",
    image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?q=80&w=1935&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Chairs & Seating",
    count: "120+ Items",
    image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?q=80&w=2618&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "Storage Racks",
    count: "15+ Items",
    image: "https://images.unsplash.com/photo-1566576912906-253c723f0eb1?q=80&w=2674&auto=format&fit=crop"
  },
  {
    id: 5,
    name: "Steel Beds & Frames",
    count: "20+ Items",
    image: "https://images.unsplash.com/photo-1505693416388-b034631ac0f3?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: 6,
    name: "Modular Kitchen Units",
    count: "10+ Items",
    image: "https://images.unsplash.com/photo-1556911220-e8db8e155d1f?q=80&w=2670&auto=format&fit=crop"
  }
];

const CategorySection = () => {
  return (
    <section className="py-5 bg-white">
      <Container>
        {/* Section Header */}
        <div className="mb-5">
          <h2 className="display-6 fw-bold text-dark font-serif">
            Shop By Categories
          </h2>
          {/* A small gold underline to match your branding */}
          <div className="bg-primary mt-2" style={{ width: '60px', height: '3px' }}></div>
        </div>

        {/* Categories Grid */}
        <Row className="g-4 justify-content-center">
          {categoryData.map((item) => (
            // xs={6} means 2 items per row on mobile (standard app feel)
            // md={4} means 3 items per row on tablets
            // lg={2} means 6 items per row on desktop (like your screenshot)
            <Col xs={6} md={4} lg={2} key={item.id}>
              <div className="category-card text-center cursor-pointer">
                
                {/* 1. The Circular Image Container */}
                <div className="image-circle-wrapper mx-auto mb-3 shadow-sm">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="category-img"
                  />
                  {/* Overlay for hover effect */}
                  <div className="overlay"></div>
                </div>

                {/* 2. Text Content */}
                <h6 className="fw-bold text-dark mb-1 text-capitalize">
                  {item.name}
                </h6>
                <small className="text-muted">
                  {item.count}
                </small>

              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default CategorySection;