'use client';

import React, { useEffect, useState } from 'react';
import { Button, Modal, Form } from 'react-bootstrap';
import axios from 'axios';
import { FaPaperPlane } from 'react-icons/fa';

const LeadModal = () => {
    const [show, setShow] = useState(false);
    const [mobile, setMobile] = useState('');
    const [hasSubmitted, setHasSubmitted] = useState(false);

    useEffect(() => {
        // Check if already submitted or dismissed in this session
        const sessionSubmitted = sessionStorage.getItem('leadSubmitted');
        if (sessionSubmitted) return;

        const handleScroll = () => {
            if (window.scrollY > 300) { // Show on scroll
                setShow(true);
                window.removeEventListener('scroll', handleScroll);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleClose = () => {
        setShow(false);
        // Don't show again this session even if closed without submit? 
        // User said "it is not required", so maybe they can close it. 
        // Let's not block them again in this session if they close it.
        sessionStorage.setItem('leadSubmitted', 'true');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await axios.post('/api/leads', { mobileNumber: mobile });
            alert('Thank you! We will contact you soon.');
            setHasSubmitted(true);
            sessionStorage.setItem('leadSubmitted', 'true');
            handleClose();
        } catch (error) {
            console.error('Submit error:', error);
            alert('Failed to submit. Please try again.');
        }
    };

    return (
        <Modal show={show} onHide={handleClose} centered backdrop="static" keyboard={false}>
            <Modal.Header closeButton className="border-0 pb-0">
                <Modal.Title className="fw-bold w-100 text-center">Get a Callback!</Modal.Title>
            </Modal.Header>
            <Modal.Body className="text-center pt-0 px-4 pb-4">
                <p className="text-muted mb-4">Leave your number and we'll help you find the best furniture.</p>
                <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3">
                        <Form.Control
                            type="tel"
                            placeholder="Enter Mobile Number"
                            value={mobile}
                            onChange={(e) => setMobile(e.target.value)}
                            required
                            className="text-center form-control-lg bg-light border-0"
                        />
                    </Form.Group>
                    <div className="d-grid">
                        <Button variant="warning" size="lg" type="submit" className="fw-bold rounded-pill shadow-sm">
                            <FaPaperPlane className="me-2" /> Request Call
                        </Button>
                    </div>
                </Form>
                <Button variant="link" className="text-muted text-decoration-none mt-2 small" onClick={handleClose}>
                    No thanks, I'm just browsing
                </Button>
            </Modal.Body>
        </Modal>
    );
};

export default LeadModal;
