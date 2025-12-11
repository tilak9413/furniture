'use client'

import axios from 'axios';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { FaShoppingBag, FaStar } from 'react-icons/fa';

interface FeaturedProductsProps {
  selectedCategory?: string;
}

const FeaturedProducts = ({ selectedCategory = 'All' }: FeaturedProductsProps) => {
  const [products, setProducts] = useState<any>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('/api/product')
        let data = [];
        if (Array.isArray(response.data.data)) {
          data = response.data.data;
        } else if (response.data.datas && Array.isArray(response.data.datas)) {
          data = response.data.datas;
        } else if (response.data.product && Array.isArray(response.data.product)) {
          data = response.data.product;
        } else {
          data = [];
        }
        setProducts(data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError("Failed to load products.");
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Filter Logic
  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter((p: any) => p.category === selectedCategory);

  return (
    <section className="py-2 bg-white">
      <Container>
        {/* Section Header */}
        <div className="mb-4">
          <h2 className="display-6 fw-bold font-serif">Trending Steel Furniture</h2>
          <p className="text-muted">Top picks for durability and style.</p>
        </div>

        {filteredProducts.length === 0 && !loading && (
          <div className="text-center py-5">
            <p className="text-muted">No products found in this category.</p>
          </div>
        )}

        <Row className="g-4">
          {filteredProducts.map((product: any) => (
            <Col md={6} lg={3} key={product._id || product.id}>
              <Link href={`/product/${product._id}`} className="text-decoration-none text-dark" >
                {/* --- CARD START --- */}
                <div className="product-card h-100 position-relative">

                  {/* 1. Image Area (Light Grey Background) */}
                  <div className="image-box bg-light rounded-4 p-4 mb-3 position-relative d-flex align-items-center justify-content-center">

                    {/* "Hot" Badge */}
                    {product.isHot && (
                      <Badge bg="danger" className="position-absolute top-0 start-0 m-3 px-3 py-2 rounded-pill fw-normal">
                        Hot
                      </Badge>
                    )}

                    {/* Product Image */}
                    <img
                    style={{height:"350px", width:"100%"}}
                      src={product.image || 'https://via.placeholder.com/300'}
                      alt={product.name}
                      className="img-fluid shadow-sm rounded"
                    />

                    {/* Black Cart Button (Bottom Right of Image Box) */}
                    <button className="cart-btn position-absolute bottom-0 end-0 m-3 rounded-circle bg-black text-white border-0 d-flex align-items-center justify-content-center">
                      <FaShoppingBag size={14} />
                    </button>
                  </div>

                  {/* 2. Content Area */}
                  <div className="product-info">
                    {/* Brand Name */}
                    <small className="text-muted text-uppercase fw-semibold d-block mb-1" style={{ fontSize: '11px', letterSpacing: '1px' }}>
                      {product.category}
                    </small>

                    {/* Product Title (Serif Font) */}
                    <h5 className="fw-bold font-serif mb-2 text-dark">
                      {product.title || product.name}
                    </h5>

                    {/* Ratings */}
                    <div className="d-flex align-items-center mb-2">
                      <div className="text-warning me-2" style={{ fontSize: '12px' }}>
                        {[...Array(5)].map((_, i) => (
                          <FaStar key={i} className={i < 5 ? "" : "text-muted opacity-25"} />
                        ))}
                      </div>
                      <span className="text-muted small">50 ratings</span>
                    </div>

                    {/* Price Section */}
                    <div className="d-flex align-items-center gap-2">
                      <span className="text-muted text-decoration-line-through small">
                        ₹{product.discountPrice}
                      </span>
                      <span className="fw-bold text-dark fs-5">
                        ₹{product.regularPrice}
                      </span>
                    </div>
                  </div>
                  {/* --- CARD END --- */}
                </div>
              </Link>
            </Col>
          ))}
        </Row>
      </Container>

      {/* --- Internal CSS for UI Specifics --- */}
      <style jsx global>{`
        /* Typography */
        .font-serif {
            font-family: 'Merriweather', serif;
        }

        /* Image Box Styling */
        .image-box {
            background-color: #f6f6f6 !important; /* Specific light grey from image */
            min-height: 280px; /* Ensures all boxes are same height */
            transition: all 0.3s ease;
        }

        .product-img {
            max-height: 110px;
            min-height: 180px;
            width: 100%;
            object-fit: cover;
            transition: transform 0.3s ease;
        }

        /* Cart Button Styling */
        .cart-btn {
            width: 40px;
            height: 40px;
            transition: transform 0.2s, background-color 0.2s;
        }
        .cart-btn:hover {
            transform: scale(1.1);
            background-color: #e2ad1a !important; /* Gold hover effect */
        }

        /* Hover Effects */
        .product-card:hover .product-img {
            transform: scale(1.05); /* Slight zoom on hover */
        }
      `}</style>
    </section>
  );
}

export default FeaturedProducts;