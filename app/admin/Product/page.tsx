'use client';

import React, { useEffect, useState } from 'react';
import { Table, Badge, Button, Card, Spinner, Container, Row, Col } from 'react-bootstrap';
import { FaEye, FaEdit, FaTrash, FaBoxOpen } from 'react-icons/fa';
import axios from 'axios';
import { useRouter } from 'next/navigation';

// --- Configuration ---
// REPLACE THIS with your actual backend image folder path (e.g., http://localhost:5000/uploads/)
const IMAGE_BASE_URL = 'http://localhost:5000/public/uploads/';

// --- Types ---
// Updated to match your JSON Payload
interface Product {
  _id: string; // Changed from 'id' to '_id'
  title: string;
  sku: string;
  category: string;
  regularPrice: number;
  discountPrice: number; // Added this field
  stockQuantity: number;
  image: string | null;
  status?: string;
}

function ShowProduct() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // --- Fetch Data ---
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const token = localStorage.getItem('token');
        const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};

        const response = await axios.get('/api/product', config);
        setProducts(response.data.data || []);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError('Failed to load products');
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // --- Helpers ---
  const getStockStatus = (qty: number) => {
    if (qty > 10) return <Badge bg="success" className="px-3 py-2 rounded-pill">In Stock</Badge>;
    if (qty > 0) return <Badge bg="warning" text="dark" className="px-3 py-2 rounded-pill">Low Stock</Badge>;
    return <Badge bg="danger" className="px-3 py-2 rounded-pill">Out of Stock</Badge>;
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`/api/product/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Remove from local state using _id
      setProducts(products.filter(p => p._id !== id));
    } catch (err) {
      alert('Error deleting product');
    }
  };

  if (loading) {
    return (
      <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }

  return (
    <Container fluid className="py-4">
      {/* Header Section */}
      <Row className="mb-4 align-items-center">
        <Col>
          <h2 className="fw-bold text-dark mb-1">Product Inventory</h2>
          <p className="text-muted small">Manage your catalog, prices, and stock levels.</p>
        </Col>
        <Col xs="auto">
          <Button variant="primary" onClick={() => router.push('/admin/addNewProduct')} className="d-flex align-items-center gap-2 shadow-sm">
            <FaBoxOpen /> Add New Product
          </Button>
        </Col>
      </Row>

      {/* Main Card */}
      <Card className="border-0 shadow-sm rounded-4 overflow-hidden">
        <Card.Body className="p-0">

          {/* Table Container for Responsiveness */}
          <div className="table-responsive">
            <Table hover className="align-middle mb-0" style={{ minWidth: '800px' }}>
              <thead className="bg-light text-secondary text-uppercase small fw-bold">
                <tr>
                  <th className="ps-4 py-3" style={{ width: '300px' }}>Product Name</th>
                  <th className="py-3">SKU</th>
                  <th className="py-3">Category</th>
                  <th className="py-3">Stock Status</th>
                  <th className="py-3">Price</th>
                  <th className="text-end pe-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.length > 0 ? (
                  products.map((product) => (
                    /* CHANGED: key used product._id */
                    <tr key={product._id} className="border-bottom-hover">

                      {/* Product Name & Image */}
                      <td className="ps-4 py-3">
                        <div className="d-flex align-items-center">
                          <div
                            className="bg-light rounded-3 d-flex align-items-center justify-content-center me-3 border"
                            style={{ width: '48px', height: '48px', overflow: 'hidden' }}
                          >
                            {/* CHANGED: Logic to show Image from Payload */}
                            {product.image ? (
                              <img
                                src={product.image}
                                alt={product.title}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                              />
                            ) : (
                              <span className="text-muted fw-bold small">IMG</span>
                            )}
                          </div>
                          <div>
                            <div className="fw-bold text-dark">{product.title}</div>
                            {/* CHANGED: using product._id */}
                            <div className="text-muted small">ID: {product._id.substring(0, 6)}...</div>
                          </div>
                        </div>
                      </td>

                      {/* SKU */}
                      <td className="text-secondary fw-medium">{product.sku}</td>

                      {/* Category */}
                      <td>
                        <span className="badge bg-light text-dark border border-secondary-subtle">
                          {product.category}
                        </span>
                      </td>

                      {/* Stock Status */}
                      <td>
                        {getStockStatus(product.stockQuantity)}
                        <div className="text-muted small mt-1 ms-1">{product.stockQuantity} units</div>
                      </td>

                      {/* Price */}
                      <td className="fw-bold text-dark">
                        {/* CHANGED: Show Discount Price if available */}
                        {product.discountPrice && product.discountPrice < product.regularPrice ? (
                          <div>
                            <span className="text-danger">₹{Number(product.discountPrice).toLocaleString()}</span>
                            <br />
                            <small className="text-muted text-decoration-line-through">
                              ₹{Number(product.regularPrice).toLocaleString()}
                            </small>
                          </div>
                        ) : (
                          <span>₹{Number(product.regularPrice).toLocaleString()}</span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="text-end pe-4">
                        <div className="d-flex justify-content-end gap-2">
                          <Button
                            variant="light"
                            size="sm"
                            className="text-primary border-0 bg-primary-subtle"
                            title="View Details"
                          >
                            <FaEye />
                          </Button>
                          <Button
                            variant="light"
                            size="sm"
                            className="text-success border-0 bg-success-subtle"
                            title="Edit"
                            onClick={() => router.push(`/admin/edit-product/${product._id}`)}
                          >
                            <FaEdit />
                          </Button>
                          <Button
                            variant="light"
                            size="sm"
                            className="text-danger border-0 bg-danger-subtle"
                            title="Delete"
                            onClick={() => handleDelete(product._id)}
                          >
                            <FaTrash />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="text-center py-5 text-muted">
                      <div className="mb-2"><FaBoxOpen size={40} className="opacity-25" /></div>
                      No products found. Start adding some!
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default ShowProduct;