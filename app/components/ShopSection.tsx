'use client'

import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Spinner } from 'react-bootstrap';
// Make sure to import your products component
import FeaturedProducts from './FeaturedProducts'; 

const ShopSection = () => {
  // 1. State for Data and Selection
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  // 2. Fetch Categories from your API
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        // Replace with your actual API endpoint
        const response = await fetch('api/category'); 
        const data = await response.json();
        setCategories(data.categories);
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch categories:", error);
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <section className="py-5 bg-white" id="shop-section">
      <Container>
        
        {/* --- SECTION HEADER --- */}
        <div className="mb-5 text-center">
          <h2 className="display-6 fw-bold text-dark font-serif">
            Our Collection
          </h2>
          <div className="bg-primary mx-auto mt-2" style={{ width: '60px', height: '3px' }}></div>
          <p className="text-muted mt-3">Filter by category to find exactly what you need.</p>
        </div>

        {/* --- DYNAMIC CATEGORY GRID (Replaces the top section) --- */}
        {loading ? (
          <div className="text-center py-5">
             <Spinner animation="border" variant="warning" />
          </div>
        ) : (
          <Row className="g-4 justify-content-center mb-5">
            
            {/* 'ALL' OPTION - Hardcoded as the first choice */}
            <Col xs={6} md={4} lg={2} onClick={() => setSelectedCategory('All')}>
              <div className="category-card text-center cursor-pointer" style={{ cursor: 'pointer' }}>
                <div 
                  className={`mx-auto mb-3 shadow-sm rounded-circle d-flex align-items-center justify-content-center border ${selectedCategory === 'All' ? 'border-warning border-3' : 'border-light'}`}
                  style={{ width: '100px', height: '100px', overflow: 'hidden', backgroundColor: '#f8f9fa' }}
                >
                  <span className="fw-bold text-muted">ALL</span>
                </div>
                <h6 className={`fw-bold mb-1 text-capitalize ${selectedCategory === 'All' ? 'text-warning' : 'text-dark'}`}>
                  All Products
                </h6>
              </div>
            </Col>

            {/* API CATEGORIES MAP */}
            {categories.map((cat:any) => (
              <Col xs={6} md={4} lg={2} key={cat._id} onClick={() => setSelectedCategory(cat.name)}>
                <div className="category-card text-center cursor-pointer" style={{ cursor: 'pointer' }}>
                  
                  {/* Image Container */}
                  <div 
                    className={`mx-auto mb-3 shadow-sm rounded-circle border ${selectedCategory === cat.name ? 'border-warning border-3' : 'border-light'}`}
                    style={{ width: '100px', height: '100px', overflow: 'hidden' }}
                  >
                    <img 
                      src={cat.image || '/placeholder.jpg'} // Fallback image if none exists
                      alt={cat.name} 
                      className="w-100 h-100 object-fit-cover"
                    />
                  </div>

                  {/* Text Content */}
                  <h6 className={`fw-bold mb-1 text-capitalize ${selectedCategory === cat.name ? 'text-warning' : 'text-dark'}`}>
                    {cat.name}
                  </h6>
                  {/* Optional: If your API returns product count */}
                  {cat.productCount && (
                    <small className="text-muted">{cat.productCount} Items</small>
                  )}
                </div>
              </Col>
            ))}
          </Row>
        )}

        {/* --- PRODUCTS LISTING --- */}
        {/* Pass the selectedCategory state to your products component */}
        <FeaturedProducts selectedCategory={selectedCategory} />

      </Container>
    </section>
  );
}

export default ShopSection;