'use client';

import React, { useState, useEffect } from 'react';
import { Row, Col, Form, Button, Spinner, Alert } from 'react-bootstrap';
import { Formik, FormikHelpers } from 'formik';
import * as Yup from 'yup';
import axios, { AxiosError } from 'axios';
import { useRouter } from 'next/navigation';

// --- Types ---
interface FormValues {
  username: string; // Changed from email to username
  password: string;
  rememberMe: boolean;
}

// Define the shape of the error response from your API
interface ApiErrorResponse {
  message: string;
}

// --- Validation ---
const ValidationSchema = Yup.object().shape({
  username: Yup.string()
    .required('Username is required'), // Removed .email() check
  password: Yup.string()
    .min(6, 'Password is too short')
    .required('Password is required'),
});

// --- Helper Icon ---
const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M23.52 12.29C23.52 11.43 23.44 10.61 23.3 9.82H12V14.45H18.46C18.18 15.92 17.33 17.17 16.06 18.01V20.97H19.93C22.19 18.89 23.52 15.82 23.52 12.29Z" fill="#4285F4" />
    <path d="M12 24C15.24 24 17.96 22.92 19.93 21.09L16.06 18.13C14.98 18.85 13.61 19.28 12 19.28C8.87 19.28 6.22 17.17 5.27 14.31H1.27V17.41C3.25 21.34 7.31 24 12 24Z" fill="#34A853" />
    <path d="M5.27 14.29C5.03 13.57 4.9 12.8 4.9 12C4.9 11.2 5.03 10.43 5.27 9.71V6.61H1.27C0.46 8.22 0 10.05 0 12C0 13.95 0.46 15.78 1.27 17.39L5.27 14.29Z" fill="#FBBC05" />
    <path d="M12 4.72C13.76 4.72 15.34 5.33 16.58 6.52L19.99 3.11C17.95 1.21 15.23 0 12 0C7.31 0 3.25 2.66 1.27 6.59L5.27 9.69C6.22 6.83 8.87 4.72 12 4.72Z" fill="#EA4335" />
  </svg>
);

const LoginPage: React.FC = () => {
  const router = useRouter();
  const [globalError, setGlobalError] = useState<string | null>(null);

  // Initial values now use username
  const initialValues: FormValues = {
    username: '',
    password: '',
    rememberMe: false,
  };


  const handleSubmit = async (
    values: FormValues,
    { setSubmitting, setErrors }: FormikHelpers<FormValues>
  ) => {
    setGlobalError(null);

    try {

      const response = await axios.post('/api/login', {
        username: values.username,
        password: values.password,
      });

      // 3. Success Handling
      if (response.status === 200) {
        const { token, user } = response.data;

        // Save token and user data
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));

        // Set cookie manually for middleware support
        document.cookie = `token=${token}; path=/; max-age=86400; SameSite=Strict`;

        if (values.rememberMe) {
          localStorage.setItem('rememberedUsername', values.username);
        }

        // Redirect to dashboard
        router.push('/admin');
      }

    } catch (error) {
      // 4. Robust Error Handling
      const err = error as AxiosError<ApiErrorResponse>;

      if (err.response) {
        const status = err.response.status;
        const msg = err.response.data?.message || 'Login failed';

        if (status === 400 || status === 401) {
          // Highlight fields red
          setErrors({ username: ' ', password: ' ' });
          setGlobalError(msg);
        } else {
          setGlobalError('Something went wrong on the server. Please try again later.');
        }
      } else if (err.request) {
        setGlobalError('Network error. Please check your internet connection.');
      } else {
        setGlobalError('An unexpected error occurred.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="premium-card">
        <Row className="g-0 h-100">

          {/* --- Left Column: Form --- */}
          <Col lg={6} className="form-section">
            <div className="w-100" style={{ maxWidth: '420px', margin: '0 auto' }}>

              <h1 className="brand-title">Login</h1>

              {globalError && (
                <Alert variant="danger" onClose={() => setGlobalError(null)} dismissible>
                  {globalError}
                </Alert>
              )}

              <Formik
                initialValues={initialValues}
                validationSchema={ValidationSchema}
                onSubmit={handleSubmit}
              >
                {({
                  handleSubmit,
                  handleChange,
                  handleBlur,
                  values,
                  touched,
                  errors,
                  isSubmitting,
                }) => (
                  <Form noValidate onSubmit={handleSubmit}>

                    {/* Username Input */}
                    <Form.Group className="mb-4" controlId="username">
                      <Form.Label className="field-label">Username</Form.Label>
                      <Form.Control
                        type="text"
                        name="username"
                        placeholder="Type your username"
                        value={values.username}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        isInvalid={touched.username && !!errors.username}
                        className="premium-input"
                      />
                      <Form.Control.Feedback type="invalid" className="mt-2">
                        {errors.username}
                      </Form.Control.Feedback>
                    </Form.Group>

                    {/* Password Input */}
                    <Form.Group className="mb-4" controlId="password">
                      <Form.Label className="field-label">Password</Form.Label>
                      <Form.Control
                        type="password"
                        name="password"
                        placeholder="Type your password"
                        value={values.password}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        isInvalid={touched.password && !!errors.password}
                        className="premium-input"
                      />
                      <Form.Control.Feedback type="invalid" className="mt-2">
                        {errors.password}
                      </Form.Control.Feedback>
                    </Form.Group>

                    {/* Remember Me & Forgot Password */}
                    <div className="d-flex justify-content-between align-items-center mb-5">
                      <Form.Check
                        type="checkbox"
                        id="rememberMe"
                        name="rememberMe"
                        label="Remember me"
                        checked={values.rememberMe}
                        onChange={handleChange}
                        className="text-muted small"
                      />
                      <a href="#forgot" className="forgot-link text-decoration-none">
                        Forgot password?
                      </a>
                    </div>

                    {/* Submit Button */}
                    <div className="d-grid mb-4">
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn-premium text-white"
                      >
                        {isSubmitting ? (
                          <>
                            <Spinner
                              as="span"
                              animation="border"
                              size="sm"
                              role="status"
                              aria-hidden="true"
                              className="me-2"
                            />
                            Logging in...
                          </>
                        ) : (
                          'Log in'
                        )}
                      </Button>
                    </div>

                    {/* Divider */}
                    <div className="position-relative text-center mb-4">
                      <hr className="text-muted opacity-25" />
                      <span className="position-absolute top-50 start-50 translate-middle bg-white px-3 text-muted small">
                        Or
                      </span>
                    </div>


                    <div className="d-grid">
                      <Button variant="light" className="btn-google">
                        <GoogleIcon />
                        Sign in with Google
                      </Button>
                    </div>

                  </Form>
                )}
              </Formik>
            </div>
          </Col>

          <Col lg={6} className="d-none d-lg-block image-section">
            <div className="image-overlay"></div>
          </Col>

        </Row>
      </div>
    </div>
  );
};

export default LoginPage;