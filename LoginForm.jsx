import React, { useState } from 'react';
import { Form, Button, Card, Alert } from 'react-bootstrap';

const LoginForm = ({ onLoginSuccess }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (username === 'Cognizant' && password === 'Hello123') {
            onLoginSuccess();
        } else {
            alert('credentials entered are incorrect');
        }
    };

    return (
        <div className="d-flex align-items-center justify-content-center h-100" style={{ fontFamily: 'Arial, sans-serif' }}>
            <div style={{ position: 'relative' }}>
                <div className="mb-4 text-center">
                    <h5 className="fw-bold fs-4" style={{ color: '#333333' }}>
                        <i className="bi bi-mortarboard-fill me-2"></i>
                        eLearning Platform
                    </h5>
                </div>

                <Card className="shadow-lg p-4" style={{ width: '100%', maxWidth: '400px', borderRadius: '15px', border: 'none' }}>
                    <Card.Body>
                        <h3 className="text-center mb-4 fw-normal" style={{ fontSize: '36px', color: '#333333' }}>Sign In</h3>
                        <Form onSubmit={handleSubmit}>
                            <Form.Group className="mb-3" controlId="formBasicEmail">
                                <Form.Control
                                    type="text"
                                    placeholder="User Name"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="border-0 py-3"
                                    style={{ backgroundColor: '#F2F2F2', fontSize: '14px', color: '#5e5e5e' }}
                                />
                            </Form.Group>

                            <Form.Group className="mb-4" controlId="formBasicPassword">
                                <Form.Control
                                    type="password"
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="border-0 py-3"
                                    style={{ backgroundColor: '#F2F2F2', fontSize: '14px', color: '#5e5e5e' }}
                                />
                            </Form.Group>

                            <div className="text-end mb-4">
                                <a href="#" style={{ color: '#00AEEF', textDecoration: 'none', fontSize: '13px' }}>Forgot Password?</a>
                            </div>

                            <div className="d-grid">
                                <Button type="submit" className="py-2 text-uppercase" style={{ backgroundColor: '#0D3563', border: 'none', borderRadius: '25px', fontSize: '14px', fontWeight: 'bold' }}>
                                    SIGN IN
                                </Button>
                            </div>
                        </Form>
                    </Card.Body>
                </Card>
            </div>
        </div>
    );
};

export default LoginForm;
