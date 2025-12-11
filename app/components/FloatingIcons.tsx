'use client';
import React from 'react';
import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';

const FloatingIcons = () => {
    return (
        <>
            {/* Left Phone Icon (Animated) */}
            <a
                href="tel:9967745712"
                className="position-fixed bottom-0 start-0 m-4 d-flex align-items-center justify-content-center text-white text-decoration-none shadow-lg "
                style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    backgroundColor: '#0d6efd', // Bootstrap primary blue
                    zIndex: 1050, // High z-index to stay on top
                    animation: 'pulse 2s infinite'
                }}
            >
                <FaPhoneAlt size={24} />
            </a>

            {/* Right WhatsApp/Action Icon */}
            <a
                href="https://wa.me/919967745712" // Assuming India code
                target="_blank"
                rel="noreferrer"
                className="position-fixed bottom-0 end-0 m-4 mb-5 pb-4 d-flex align-items-center justify-content-center text-white text-decoration-none shadow-lg bg-success"
                style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    zIndex: 1050,
                    marginBottom: "90px" // To avoid overlap with scroll to top button if any, or just spacing
                }}
            >
                <FaWhatsapp size={30} />
            </a>

            <style jsx global>{`
                @keyframes pulse {
                    0% {
                        box-shadow: 0 0 0 0 rgba(13, 110, 253, 0.7);
                    }
                    70% {
                        box-shadow: 0 0 0 15px rgba(13, 110, 253, 0);
                    }
                    100% {
                        box-shadow: 0 0 0 0 rgba(13, 110, 253, 0);
                    }
                }
            `}</style>
        </>
    );
}

export default FloatingIcons;
