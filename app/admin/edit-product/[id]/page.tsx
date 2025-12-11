'use client';

import React, { useEffect, useState } from 'react';
import { Row, Col, Button, Card, InputGroup, Form as BootstrapForm, Alert, Spinner } from 'react-bootstrap';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { useRouter, useParams } from 'next/navigation';
import {
    FaBox, FaTag, FaMoneyBillWave, FaCloudUploadAlt,
    FaSave, FaArrowLeft, FaCheckCircle, FaExclamationTriangle
} from 'react-icons/fa';
import { BiCategory } from 'react-icons/bi';
import { MdDescription } from 'react-icons/md';


const EditProduct: React.FC = () => {
    const router = useRouter();
    const { id } = useParams();

    const [loading, setLoading] = useState(true);
    const [initialValues, setInitialValues] = useState<any>(null);
    const [previewImage, setPreviewImage] = useState<string | null>(null);
    const [serverError, setServerError] = useState<string | null>(null);
    const [categories, setCategories] = useState<any[]>([]);

    useEffect(() => {
        const fetchCats = async () => {
            try {
                const res = await axios.get('/api/category');
                setCategories(res.data.categories);
            } catch (e) { console.error('Failed to load categories'); }
        }
        fetchCats();
    }, []);

    // --- Fetch Product Data ---
    useEffect(() => {
        const fetchProduct = async () => {
            try {
                if (!id) return;

                // Use standard API route
                const response = await axios.get(`/api/product/${id}`);
                const product = response.data.product;

                setInitialValues({
                    title: product.title || '',
                    productType: product.productType || 'Simple Product',
                    regularPrice: product.regularPrice || '',
                    discountPrice: product.discountPrice || '',
                    description: product.description || '',
                    category: product.category || '',
                    tags: product.tags || '',
                    sku: product.sku || '',
                    stockQuantity: product.stockQuantity || '',
                    manageStock: product.manageStock ?? true,
                    image: null, // File input starts empty
                });

                // Set existing image for preview
                if (product.image) {
                    setPreviewImage(product.image);
                }

                setLoading(false);
            } catch (err) {
                console.error("Fetch error:", err);
                setServerError("Failed to load product details.");
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);


    // --- API SUBMISSION HANDLER ---
    const handleSubmit = async (values: any, { setSubmitting }: any) => {
        setServerError(null);
        console.log('tilak')
        const token = localStorage.getItem('token');

        if (!token) {
            setServerError('You are not logged in. Please login to continue.');
            setSubmitting(false);
            return;
        }

        try {
            const formData = new FormData();

            // Append fields
            formData.append('title', values.title);
            formData.append('regularPrice', values.regularPrice);
            formData.append('sku', values.sku);
            formData.append('category', values.category);
            formData.append('productType', values.productType);
            formData.append('manageStock', String(values.manageStock));

            if (values.description) formData.append('description', values.description);
            if (values.tags) formData.append('tags', values.tags);
            if (values.discountPrice) formData.append('discountPrice', values.discountPrice);
            if (values.stockQuantity) formData.append('stockQuantity', values.stockQuantity);

            // Only append image if a new file was selected
            if (values.image instanceof File) {
                formData.append('image', values.image);
            }

            // PUT Request
            const response = await axios.put(`/api/product/${id}`, formData, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.status === 200) {
                alert('Product Updated Successfully!');
                router.push('/admin/Product'); // Redirect to list
            }

        } catch (error: any) {
            console.error('Update Error:', error);
            if (axios.isAxiosError(error)) {
                const msg = error.response?.data?.message || 'Failed to update product.';
                setServerError(`Error: ${msg}`);
            } else {
                setServerError('An unexpected error occurred.');
            }
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
                <Spinner animation="border" variant="primary" />
            </div>
        );
    }

    if (!initialValues) {
        return (
            <Alert variant="danger" className="m-5">
                <FaExclamationTriangle className="me-2" /> Product not found or could not be loaded.
                <Button variant="link" onClick={() => router.back()}>Go Back</Button>
            </Alert>
        );
    }

    return (
        <Formik
            initialValues={initialValues}
            onSubmit={handleSubmit}
            enableReinitialize
        >
            {({ values, errors, touched, setFieldValue, isSubmitting }: any) => (
                <Form className="p-3">
                    {/* Header */}
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <div>
                            <Button variant="link" className="text-decoration-none text-muted p-0 mb-1" onClick={() => router.back()}>
                                <FaArrowLeft className="me-1" /> Back to List
                            </Button>
                            <h2 className="fw-bold mb-1">Edit Product</h2>
                            <p className="text-muted small mb-0">Update inventory details for <span className="fw-bold text-primary">{values.sku}</span></p>
                        </div>
                        <div className="d-flex gap-2">
                            <Button
                                variant="primary"
                                type="submit"
                                disabled={isSubmitting}
                                className="d-flex align-items-center gap-2 shadow-sm"
                            >
                                <FaSave /> {isSubmitting ? 'Updating...' : 'Save Changes'}
                            </Button>
                        </div>
                    </div>

                    {/* Error Alert */}
                    {serverError && (
                        <Alert variant="danger" onClose={() => setServerError(null)} dismissible>
                            {serverError}
                        </Alert>
                    )}

                    <Row>
                        {/* LEFT COLUMN */}
                        <Col lg={8}>
                            <Card className="border-0 shadow-sm mb-4">
                                <Card.Body className="p-4">

                                    {/* Title Field */}
                                    <BootstrapForm.Group className="mb-4">
                                        <BootstrapForm.Label className="fw-bold text-muted small text-uppercase">
                                            <FaBox className="me-2 text-primary" />Product Title <span className="text-danger">*</span>
                                        </BootstrapForm.Label>
                                        <Field
                                            name="title"
                                            className={`form-control py-2 fs-5 fw-semibold border-secondary-subtle ${touched.title && errors.title ? 'is-invalid' : ''}`}
                                        />
                                        <ErrorMessage name="title" component="div" className="invalid-feedback" />
                                    </BootstrapForm.Group>

                                    {/* Type & Status */}
                                    <Row className="mb-4">
                                        <Col md={6}>
                                            <BootstrapForm.Label className="fw-bold text-muted small">Product Type</BootstrapForm.Label>
                                            <Field as="select" name="productType" className="form-select border-secondary-subtle">
                                                <option value="Simple Product">Simple Product</option>
                                                <option value="Variable Product">Variable Product</option>
                                            </Field>
                                        </Col>
                                        <Col md={6}>
                                            <BootstrapForm.Label className="fw-bold text-muted small">Status</BootstrapForm.Label>
                                            <div className="d-flex align-items-center text-success fw-bold border p-2 rounded border-secondary-subtle bg-light">
                                                <FaCheckCircle className="me-2" /> Online
                                            </div>
                                        </Col>
                                    </Row>

                                    {/* Pricing */}
                                    <Row className="mb-4">
                                        <Col md={6}>
                                            <BootstrapForm.Group>
                                                <BootstrapForm.Label className="fw-bold text-muted small">
                                                    <FaMoneyBillWave className="me-2 text-success" />Regular Price (₹) <span className="text-danger">*</span>
                                                </BootstrapForm.Label>
                                                <InputGroup hasValidation>
                                                    <InputGroup.Text>₹</InputGroup.Text>
                                                    <Field
                                                        name="regularPrice"
                                                        type="number"
                                                        className={`form-control ${touched.regularPrice && errors.regularPrice ? 'is-invalid' : ''}`}
                                                    />
                                                    <ErrorMessage name="regularPrice" component="div" className="invalid-feedback" />
                                                </InputGroup>
                                            </BootstrapForm.Group>
                                        </Col>
                                        <Col md={6}>
                                            <BootstrapForm.Group>
                                                <BootstrapForm.Label className="fw-bold text-muted small">
                                                    Discounted Price (₹)
                                                </BootstrapForm.Label>
                                                <InputGroup hasValidation>
                                                    <InputGroup.Text>₹</InputGroup.Text>
                                                    <Field
                                                        name="discountPrice"
                                                        type="number"
                                                        className={`form-control ${touched.discountPrice && errors.discountPrice ? 'is-invalid' : ''}`}
                                                    />
                                                    <ErrorMessage name="discountPrice" component="div" className="invalid-feedback" />
                                                </InputGroup>
                                            </BootstrapForm.Group>
                                        </Col>
                                    </Row>

                                    {/* Description */}
                                    <BootstrapForm.Group className="mb-4">
                                        <BootstrapForm.Label className="fw-bold text-muted small">
                                            <MdDescription className="me-2 text-primary" />Short Description
                                        </BootstrapForm.Label>
                                        <Field
                                            as="textarea"
                                            name="description"
                                            rows={4}
                                            className={`form-control border-secondary-subtle ${touched.description && errors.description ? 'is-invalid' : ''}`}
                                        />
                                        <ErrorMessage name="description" component="div" className="invalid-feedback" />
                                    </BootstrapForm.Group>
                                </Card.Body>
                            </Card>

                            {/* Category & Tags */}
                            <Card className="border-0 shadow-sm">
                                <Card.Body className="p-4">
                                    <Row>
                                        <Col md={6}>
                                            <BootstrapForm.Group className="mb-3">
                                                <BootstrapForm.Label className="fw-bold text-muted small">
                                                    <BiCategory className="me-2 text-primary" />Category <span className="text-danger">*</span>
                                                </BootstrapForm.Label>
                                                <Field
                                                    as="select"
                                                    name="category"
                                                    className={`form-select ${touched.category && errors.category ? 'is-invalid' : ''}`}
                                                >
                                                    <option value="">Select Category</option>
                                                    {categories.map((cat: any) => (
                                                        <option key={cat._id} value={cat.name}>{cat.name}</option>
                                                    ))}
                                                </Field>
                                                <ErrorMessage name="category" component="div" className="invalid-feedback" />
                                            </BootstrapForm.Group>
                                        </Col>
                                        <Col md={6}>
                                            <BootstrapForm.Group className="mb-3">
                                                <BootstrapForm.Label className="fw-bold text-muted small">
                                                    <FaTag className="me-2 text-primary" />Tags
                                                </BootstrapForm.Label>
                                                <Field
                                                    name="tags"
                                                    className="form-control"
                                                />
                                            </BootstrapForm.Group>
                                        </Col>
                                    </Row>
                                </Card.Body>
                            </Card>
                        </Col>

                        {/* RIGHT COLUMN */}
                        <Col lg={4}>
                            {/* Image Upload */}
                            <Card className="border-0 shadow-sm mb-4">
                                <Card.Header className="bg-white fw-bold py-3 border-bottom-0">
                                    Product Image
                                </Card.Header>
                                <Card.Body className="text-center">
                                    <div
                                        className="image-upload-box border rounded bg-light mb-3 d-flex align-items-center justify-content-center position-relative overflow-hidden"
                                        style={{ height: '250px', borderStyle: 'dashed', borderWidth: '2px' }}
                                    >
                                        {previewImage ? (
                                            <img src={previewImage} alt="Preview" className="w-100 h-100 object-fit-contain" />
                                        ) : (
                                            <div className="text-muted">
                                                <FaCloudUploadAlt size={40} className="mb-2" />
                                                <p className="mb-0 small">No image uploaded</p>
                                            </div>
                                        )}
                                        <input
                                            type="file"
                                            accept="image/*"
                                            className="position-absolute top-0 start-0 w-100 h-100 opacity-0 cursor-pointer"
                                            onChange={(event) => {
                                                if (event.currentTarget.files && event.currentTarget.files[0]) {
                                                    const file = event.currentTarget.files[0];
                                                    setFieldValue("image", file);
                                                    setPreviewImage(URL.createObjectURL(file));
                                                }
                                            }}
                                        />
                                    </div>
                                    <small className="text-muted d-block">Click image to change (Optional)</small>
                                </Card.Body>
                            </Card>

                            {/* Inventory Details */}
                            <Card className="border-0 shadow-sm">
                                <Card.Header className="bg-white fw-bold py-3 border-bottom-0">
                                    Inventory Details
                                </Card.Header>
                                <Card.Body>
                                    <BootstrapForm.Group className="mb-3">
                                        <BootstrapForm.Label className="small fw-bold text-muted">SKU <span className="text-danger">*</span></BootstrapForm.Label>
                                        <Field
                                            name="sku"
                                            className={`form-control ${touched.sku && errors.sku ? 'is-invalid' : ''}`}
                                        />
                                        <ErrorMessage name="sku" component="div" className="invalid-feedback" />
                                    </BootstrapForm.Group>

                                    <BootstrapForm.Group className="mb-3">
                                        <BootstrapForm.Label className="small fw-bold text-muted">Stock Quantity</BootstrapForm.Label>
                                        <Field
                                            name="stockQuantity"
                                            type="number"
                                            className={`form-control ${touched.stockQuantity && errors.stockQuantity ? 'is-invalid' : ''}`}
                                        />
                                        <ErrorMessage name="stockQuantity" component="div" className="invalid-feedback" />
                                    </BootstrapForm.Group>

                                    <BootstrapForm.Check>
                                        <Field
                                            type="checkbox"
                                            name="manageStock"
                                            className="form-check-input"
                                            id="manageStockCheck"
                                        />
                                        <BootstrapForm.Check.Label htmlFor="manageStockCheck">
                                            Manage Stock Level
                                        </BootstrapForm.Check.Label>
                                    </BootstrapForm.Check>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Form>
            )}
        </Formik>
    );
}

export default EditProduct;
