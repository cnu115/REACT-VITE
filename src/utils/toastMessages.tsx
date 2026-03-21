import Toast from 'react-bootstrap/Toast';
import ToastContainer from 'react-bootstrap/ToastContainer';
import type { VariantTypes } from '../types';
import { useEffect, useState } from 'react';

function ToastMessages({ variant, message, title }: 
    { variant: VariantTypes, message: string, title: string }) {
    const [show, setShow] = useState(false);

    useEffect(() => {
        setShow(true)
    }, [variant])

    return (
        <div
            aria-live="polite"
            aria-atomic="true"
            style={{ minHeight: '240px' }}
        >
            <ToastContainer position="top-end" className="p-3" style={{ zIndex: 1 }}>
                <Toast onClose={() => setShow(false)} show={show} delay={3000} bg={variant.toLowerCase()} autohide>
                    <Toast.Header>
                        <img
                            src="holder.js/20x20?text=%20"
                            className="rounded me-2"
                            alt=""
                        />
                        <strong className="me-auto">{title}</strong>
                        <small className="text-muted">just now</small>
                    </Toast.Header>
                    <Toast.Body className={variant === 'danger'? 'text-white' : ""} 
                    >{message}</Toast.Body>
                </Toast>
            </ToastContainer>
        </div>
    );
}

export default ToastMessages;