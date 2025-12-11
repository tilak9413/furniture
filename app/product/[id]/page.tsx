'use client';

import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button, Image, Spinner, Alert } from 'react-bootstrap';
import { useParams } from 'next/navigation';
import axios from 'axios';
// Icons
import { FaStar, FaCheckCircle, FaRegClock, FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import { FaXTwitter } from "react-icons/fa6";

export default function ProductDetailsPage() {
  const params = useParams();
  const { id } = params;

  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);
  
  // UI States
  const [quantity, setQuantity] = useState(1);

  // --- FETCH DATA ---
  useEffect(() => {
    if (!id) return;
    const fetchSingleProduct = async () => {
      try {
        // Fetching based on your API structure
        const response = await axios.get(`/api/product?id=${id}`);
        // Handle if response is { product: {...} } or { data: {...} }
        setProduct(response.data.product || response.data.data); 
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Product not found");
        setLoading(false);
      }
    };
    fetchSingleProduct();
  }, [id]);

  // --- HANDLERS ---
  const handleQtyChange = (val: number) => {
    if (quantity + val >= 1) setQuantity(quantity + val);
  };

  if (loading) return <Container className="py-5 text-center"><Spinner animation="border" /></Container>;
  if (error || !product) return <Container className="py-5 text-center"><Alert variant="danger">{error}</Alert></Container>;

  // Use DB image or fallback
  const mainImage = product.image || "https://placehold.co/600x400";

  return (
    <Container className="py-5">
      <Row className="gx-5"> {/* gx-5 adds gutter space between columns */}
        
        {/* --- LEFT COLUMN: IMAGES --- */}
        <Col lg={7} className="mb-4">
          {/* Main Image Box */}
          <div className="main-image-box mb-3 position-relative">
            <Image 
            style={{height:"500px", maxHeight:"500px" ,minHeight:"500px" , }}
              src={mainImage} 
              alt={product.title} 
              className="img-fluid w-100" 
            />
          </div>
        </Col>

        {/* --- RIGHT COLUMN: PRODUCT INFO --- */}
        <Col lg={5}>
          {/* Brand / Category */}
          <div className="text-muted small fw-bold mb-2 text-uppercase" style={{letterSpacing: '1px'}}>
            {product.category || "Furniture"}
          </div>

          {/* Title */}
          <h1 className="display-6 fw-bold font-serif mb-2 text-dark">
            {product.title}
          </h1>

          {/* Reviews Star Rating */}
          <div className="d-flex align-items-center mb-3">
             <div className="text-warning me-2" style={{fontSize: '0.9rem'}}>
               {[...Array(5)].map((_, i) => <FaStar key={i} />)}
             </div>
             <a href="#" className="text-muted text-decoration-underline small">02 Reviews</a>
          </div>

          {/* Price Section */}
          <div className="mb-3 d-flex align-items-center gap-3">
             {/* Old Price */}
             <span className="text-muted text-decoration-line-through fs-5">
               ₹{Number(product.regularPrice).toLocaleString()}
             </span>
             {/* New Price */}
             <span className="fw-bold fs-2 text-dark">
               ₹{Number(product.discountPrice || product.regularPrice).toLocaleString()}
             </span>
          </div>

          {/* Description */}
          <p className="text-muted mb-4" style={{lineHeight: '1.6', fontSize: '0.95rem'}}>
            {product.description}
          </p>

          {/* Stock Status */}
          <div className="mb-4 text-success d-flex align-items-center small fw-semibold">
             <FaCheckCircle className="me-2" />
             {product.stockQuantity > 0 
                ? `In stock (${product.stockQuantity} units), ready to be shipped` 
                : <span className="text-danger">Out of Stock</span>
             }
          </div>

          {/* Quantity Selector */}
          <div className="mb-4">
             <label className="d-block small fw-bold mb-2">Quantity</label>
             <div className="qty-selector d-inline-flex align-items-center border rounded-pill px-2">
                <button onClick={() => handleQtyChange(-1)} className="btn btn-link text-dark text-decoration-none px-2">-</button>
                <span className="mx-2 fw-bold">{quantity}</span>
                <button onClick={() => handleQtyChange(1)} className="btn btn-link text-dark text-decoration-none px-2">+</button>
             </div>
          </div>

          {/* SKU */}
          <div className="mb-4 small">
             <span className="fw-bold">SKU:</span> <span className="text-muted">{product.sku}</span>
          </div>

          {/* Buttons Row */}
          <div className="d-flex gap-3 mb-5">
             <Button variant="dark" className="rounded-pill py-2 px-4 w-50 fw-semibold">
                call Now
             </Button>
          </div>

          {/* Footer Info (Returns & Share) */}
          <div className="border-top pt-4">
             <div className="d-flex align-items-center gap-2 mb-2 text-muted small">
                <FaRegClock /> 90 day returns policy
             </div>
             <div className="d-flex align-items-center gap-2 mb-4 text-muted small">
                <FaRegClock /> 90 day returns policy
             </div>

             <div className="d-flex align-items-center gap-3">
                <span className="fw-bold small">Share:</span>
                <FaXTwitter className="social-icon" />
                <FaFacebookF className="social-icon" />
                <FaInstagram className="social-icon" />
                <FaLinkedinIn className="social-icon" />
             </div>
          </div>
        </Col>
      </Row>

      {/* --- INLINE CSS FOR EXACT STYLING --- */}
      <style jsx global>{`
        .font-serif {
            font-family: 'Times New Roman', Times, serif; /* Matches image font style */
        }
        
        /* Main Image Area */
        .main-image-box {
            background-color: #f4f4f4;
            border-radius: 8px;
            padding: 40px;
            min-height: 400px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .nav-arrow {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            width: 40px;
            height: 40px;
            background: white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            box-shadow: 0 2px 5px rgba(0,0,0,0.1);
            font-weight: bold;
            color: #333;
        }
        .nav-arrow.left { left: 20px; }
        .nav-arrow.right { right: 20px; }

        /* Thumbnails */
        .thumb-box {
            width: 80px;
            height: 80px;
            background: #f4f4f4;
            border-radius: 8px;
            padding: 5px;
            cursor: pointer;
            border: 2px solid transparent;
        }
        .thumb-box.active {
            border-color: #000;
        }

        /* Quantity Selector */
        .qty-selector {
            border: 1px solid #ddd !important;
            height: 45px;
            min-width: 120px;
            justify-content: space-between;
        }

        /* Social Icons */
        .social-icon {
            cursor: pointer;
            font-size: 1.1rem;
            color: #555;
            transition: color 0.2s;
        }
        .social-icon:hover {
            color: #000;
        }
      `}</style>
    </Container>
  );
}