import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
    return (
        <footer className="py-3 mt-auto">
            <Container>
                <Row className="align-items-center" style={{ fontFamily: 'Arial, sans-serif' }}>
                    <Col xs={12} md={6} className="text-end text-md-start mb-2 mb-md-0">
                        <span style={{ fontSize: '13px', color: '#5e5e5e' }}>Need Help? </span>
                        <a href="#" className="text-decoration-none" style={{ color: '#00AEEF', fontSize: '13px' }}>Chat with Us</a>
                    </Col>
                    <Col xs={12} md={6} className="text-end">
                        <small style={{ color: '#5e5e5e', fontSize: '13px' }}>Copyright © 2021. All rights reserved</small>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
};

export default Footer;
