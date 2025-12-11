'use client';

import React, { useEffect, useState } from 'react';
import { Table, Button, Card, Spinner, Container } from 'react-bootstrap';
import axios from 'axios';
import { FaTrash } from 'react-icons/fa';

interface Lead {
    _id: string;
    mobileNumber: string;
    createdAt: string;
}

const LeadsPage = () => {
    const [leads, setLeads] = useState<Lead[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchLeads();
    }, []);

    const fetchLeads = async () => {
        try {
            const token = localStorage.getItem('token');
            const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};
            const res = await axios.get('/api/leads', config);
            setLeads(res.data.leads);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching leads:', error);
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Delete this lead?')) return;
        try {
            const token = localStorage.getItem('token');
            const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};
            await axios.delete(`/api/leads/${id}`, config);
            setLeads(leads.filter(l => l._id !== id));
        } catch (error) {
            console.error('Error deleting lead');
        }
    };

    return (
        <Container fluid className="py-4">
            <h2 className="mb-4">Customer Callback Leads</h2>
            <Card className="border-0 shadow-sm">
                <Card.Body className="p-0">
                    {loading ? (
                        <div className="text-center p-5"><Spinner animation="border" /></div>
                    ) : (
                        <Table hover responsive className="mb-0 align-middle">
                            <thead className="bg-light">
                                <tr>
                                    <th className="py-3 ps-4">Date</th>
                                    <th className="py-3">Mobile Number</th>
                                    <th className="py-3 text-end pe-4">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {leads.length > 0 ? leads.map(lead => (
                                    <tr key={lead._id}>
                                        <td className="ps-4 text-muted">
                                            {new Date(lead.createdAt).toLocaleDateString()} {new Date(lead.createdAt).toLocaleTimeString()}
                                        </td>
                                        <td className="fw-bold text-primary">
                                            <a href={`tel:${lead.mobileNumber}`} className="text-decoration-none">
                                                {lead.mobileNumber}
                                            </a>
                                        </td>
                                        <td className="text-end pe-4">
                                            <Button variant="light" size="sm" className="text-danger" onClick={() => handleDelete(lead._id)}>
                                                <FaTrash />
                                            </Button>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan={3} className="text-center py-5 text-muted">No leads found yet.</td>
                                    </tr>
                                )}
                            </tbody>
                        </Table>
                    )}
                </Card.Body>
            </Card>
        </Container>
    );
};

export default LeadsPage;
