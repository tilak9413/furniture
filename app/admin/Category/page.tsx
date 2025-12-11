'use client';
import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Button, Form, Alert, Table, Modal, Spinner } from 'react-bootstrap';
import axios from 'axios';
import { FaTrash, FaEdit, FaPlus, FaSave } from 'react-icons/fa';

// Interface for Category
interface Category {
    _id: string;
    name: string;
    image: string;
}

const CategoryPage = () => {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Modal State for Add/Edit
    const [showModal, setShowModal] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [selectedId, setSelectedId] = useState<string | null>(null);

    // Form State
    const [name, setName] = useState('');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [submitting, setSubmitting] = useState(false);

    // Fetch Categories
    const fetchCategories = async () => {
        try {
            setLoading(true);
            const res = await axios.get('/api/category');
            setCategories(res.data.categories);
            setError(null);
        } catch (err: any) {
            console.error(err);
            setError('Failed to fetch categories');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    // Handle Delete
    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this category?')) return;
        const token = localStorage.getItem('token');
        try {
            await axios.delete(`/api/category/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchCategories();
        } catch (err: any) {
            alert(err.response?.data?.message || 'Failed to delete');
        }
    };

    // Handle Submit (Add or Edit)
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        if (!token) {
            alert('Please login first');
            return;
        }

        setSubmitting(true);
        const formData = new FormData();
        formData.append('name', name);
        if (imageFile) {
            formData.append('image', imageFile);
        }

        try {
            if (editMode && selectedId) {
                await axios.put(`/api/category/${selectedId}`, formData, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            } else {
                await axios.post('/api/category', formData, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            }

            handleCloseModal();
            fetchCategories();

        } catch (err: any) {
            alert(err.response?.data?.message || 'Operation failed');
        } finally {
            setSubmitting(false);
        }
    };

    // Open Modal logic
    const handleShowAdd = () => {
        if (categories.length >= 6) {
            alert("You can only add up to 6 categories.");
            return;
        }
        setEditMode(false);
        setName('');
        setImageFile(null);
        setShowModal(true);
    };

    const handleShowEdit = (cat: Category) => {
        setEditMode(true);
        setSelectedId(cat._id);
        setName(cat.name);
        setImageFile(null); // Reset file input
        setShowModal(true);
    };

    const handleCloseModal = () => setShowModal(false);

    return (
        <div className="container-fluid py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold">Manage Categories</h2>
                <Button variant="primary" onClick={handleShowAdd} disabled={categories.length >= 6}>
                    <FaPlus className="me-2" /> Add Category
                </Button>
            </div>

            {error && <Alert variant="danger">{error}</Alert>}

            {loading ? (
                <Spinner animation="border" />
            ) : (
                <Row>
                    <Col xs={12}>
                        <div className="bg-white rounded shadow-sm overflow-hidden">
                            <Table responsive hover className="mb-0 align-middle">
                                <thead className="bg-light">
                                    <tr>
                                        <th className="py-3 ps-4 border-0">Image</th>
                                        <th className="py-3 border-0">Name</th>
                                        <th className="py-3 pe-4 text-end border-0">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {categories.length === 0 ? (
                                        <tr><td colSpan={3} className="text-center py-5">No categories found.</td></tr>
                                    ) : (
                                        categories.map((cat) => (
                                            <tr key={cat._id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                                                <td className="ps-4">
                                                    <img
                                                        src={cat.image}
                                                        alt={cat.name}
                                                        style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '8px' }}
                                                    />
                                                </td>
                                                <td className="fw-semibold text-dark">{cat.name}</td>
                                                <td className="pe-4 text-end">
                                                    <Button
                                                        variant="outline-primary"
                                                        size="sm"
                                                        className="me-2"
                                                        onClick={() => handleShowEdit(cat)}
                                                    >
                                                        <FaEdit />
                                                    </Button>
                                                    <Button
                                                        variant="outline-danger"
                                                        size="sm"
                                                        onClick={() => handleDelete(cat._id)}
                                                    >
                                                        <FaTrash />
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </Table>
                        </div>
                    </Col>
                </Row>
            )}

            {/* Add/Edit Modal */}
            <Modal show={showModal} onHide={handleCloseModal} centered>
                <Modal.Header closeButton>
                    <Modal.Title>{editMode ? 'Edit Category' : 'Add New Category'}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label>Category Name <span className="text-danger">*</span></Form.Label>
                            <Form.Control
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </Form.Group>

                        <Form.Group className="mb-4">
                            <Form.Label>Category Image {editMode && '(Leave empty to keep existing)'} <span className="text-danger">*</span></Form.Label>
                            <Form.Control
                                type="file"
                                accept="image/*"
                                onChange={(e: any) => setImageFile(e.target.files[0])}
                                required={!editMode}
                            />
                        </Form.Group>

                        <div className="d-grid">
                            <Button variant="success" type="submit" disabled={submitting}>
                                {submitting ? 'Saving...' : <><FaSave className="me-2" /> Save Category</>}
                            </Button>
                        </div>
                    </Form>
                </Modal.Body>
            </Modal>
        </div>
    );
};

export default CategoryPage;
