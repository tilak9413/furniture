'use client';

import React, { useState } from 'react';
import { Row, Col, Button, Card, InputGroup, Form as BootstrapForm, Alert } from 'react-bootstrap';
// 1. Import Formik Components
import { Formik, Form, Field, ErrorMessage, FormikHelpers, FormikProps } from 'formik';
import * as Yup from 'yup';
import axios from 'axios'; // Import Axios
import { useRouter } from 'next/navigation'; // Import Router
import {
  FaBox, FaTag, FaMoneyBillWave, FaCloudUploadAlt,
  FaSave, FaEye, FaCheckCircle
} from 'react-icons/fa';
import { BiCategory } from 'react-icons/bi';
import { MdDescription } from 'react-icons/md';

// --- Validation Schema ---
const validationSchema = Yup.object().shape({
  title: Yup.string().required('Product Title is required'),
  productType: Yup.string().required('Required'),
  regularPrice: Yup.number()
    .typeError('Must be a number')
    .positive('Must be positive')
    .required('Required'),
  discountPrice: Yup.number()
    .typeError('Must be a number')
    .positive('Must be positive')
    .lessThan(Yup.ref('regularPrice'), 'Must be less than regular price'),
  description: Yup.string().min(20, 'Description is too short'),
  category: Yup.string().required('Category is required'),
  sku: Yup.string().required('SKU is required'),
  stockQuantity: Yup.number().min(0, 'Cannot be negative'),
});

const AddProduct: React.FC = () => {
  const router = useRouter();
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [categories, setCategories] = useState<any[]>([]);

  React.useEffect(() => {
    const fetchCats = async () => {
      try {
        const res = await axios.get('/api/category');
        setCategories(res.data.categories);
      } catch (e) { console.error('Failed to load categories'); }
    }
    fetchCats();
  }, []);

  const initialValues = {
    title: '',
    productType: 'Simple Product',
    regularPrice: '',
    discountPrice: '',
    description: '',
    category: '',
    tags: '',
    sku: '',
    stockQuantity: '',
    manageStock: true,
    image: null,
  };

  // --- API SUBMISSION HANDLER ---
  const handleSubmit = async (values: any, { setSubmitting }: any) => {
    setServerError(null);

    // 1. Get Token
    const token = localStorage.getItem('token');

    if (!token) {
      setServerError('You are not logged in. Please login to continue.');
      setSubmitting(false);
      return;
    }

    try {
      // 2. Create FormData (Essential for File Uploads)
      const formData = new FormData();

      // Append all your text fields
      formData.append('title', values.title);
      formData.append('regularPrice', values.regularPrice);
      formData.append('sku', values.sku);
      formData.append('category', values.category);
      formData.append('productType', values.productType);

      // Handle Booleans (Convert to string manually)
      formData.append('manageStock', String(values.manageStock));

      // Append optional fields only if they have data
      if (values.description) formData.append('description', values.description);
      if (values.tags) formData.append('tags', values.tags);
      if (values.discountPrice) formData.append('discountPrice', values.discountPrice);
      if (values.stockQuantity) formData.append('stockQuantity', values.stockQuantity);
      if (values.image) {
        formData.append('image', values.image);
      }

      const response = await axios.post('/api/product', formData, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      // 5. Success Handling
      if (response.status === 201 || response.status === 200) {
        alert('Product Saved Successfully!');

      }

    } catch (error: any) {
      console.error('Submission Error:', error);

      // 6. Error Handling
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 401) {
          setServerError('Session expired. Please login again.');
        } else if (error.response?.status === 400) {
          setServerError('Validation Error: ' + (error.response.data.message || 'Check your inputs'));
        } else {
          setServerError('Server Error: Failed to save product.');
        }
      } else {
        setServerError('An unexpected error occurred.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      {({ values, errors, touched, setFieldValue, isSubmitting }: any) => (
        <Form>
          {/* Header */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h2 className="fw-bold mb-1">Add New Product</h2>
              <p className="text-muted small mb-0">Create new steel furniture inventory item</p>
            </div>
            <div className="d-flex gap-2">
              <Button variant="outline-dark" className="d-flex align-items-center gap-2">
                <FaEye /> View Store
              </Button>
              {/* Submit Trigger */}
              <Button
                variant="success"
                type="submit"
                disabled={isSubmitting}
                className="d-flex align-items-center gap-2 text-white"
              >
                <FaSave /> {isSubmitting ? 'Saving...' : 'Publish Product'}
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
                      placeholder="e.g. Heavy Duty Steel Almirah"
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
                            placeholder="0.00"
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
                            placeholder="0.00"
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
                      placeholder="Enter key features like steel gauge..."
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
                          placeholder="e.g. office, sturdy"
                        />
                      </BootstrapForm.Group>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            </Col>

            {/* RIGHT COLUMN */}
            <Col lg={4}>
              {/* Image Upload - Using setFieldValue */}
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
                      <img src={previewImage} alt="Preview" className="w-100 h-100 object-fit-cover" />
                    ) : (
                      <div className="text-muted">
                        <FaCloudUploadAlt size={40} className="mb-2" />
                        <p className="mb-0 small">Click to upload main image</p>
                      </div>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      className="position-absolute top-0 start-0 w-100 h-100 opacity-0 cursor-pointer"
                      onChange={(event) => {
                        if (event.currentTarget.files && event.currentTarget.files[0]) {
                          const file = event.currentTarget.files[0];
                          setFieldValue("image", file); // Formik state
                          setPreviewImage(URL.createObjectURL(file)); // Visual state
                        }
                      }}
                    />
                  </div>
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
                      placeholder="ST-001"
                    />
                    <ErrorMessage name="sku" component="div" className="invalid-feedback" />
                  </BootstrapForm.Group>

                  <BootstrapForm.Group className="mb-3">
                    <BootstrapForm.Label className="small fw-bold text-muted">Stock Quantity</BootstrapForm.Label>
                    <Field
                      name="stockQuantity"
                      type="number"
                      className={`form-control ${touched.stockQuantity && errors.stockQuantity ? 'is-invalid' : ''}`}
                      placeholder="100"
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

export default AddProduct;