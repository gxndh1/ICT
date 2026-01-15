import React from 'react';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';

const Header = ({ onLogout }) => {
    return (
        <Navbar bg="light" expand="md" className="py-3 shadow-sm">
            <Container>
                <Navbar.Brand href="#" className="d-flex align-items-center">
                    <i className="bi bi-mortarboard-fill me-2 fs-3"></i>
                    <span className="fw-bold">eLearning Platform</span>
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav" className="mt-2 mt-md-0" style={{ fontFamily: 'Arial, sans-serif' }}>
                    <Nav className="ms-auto align-items-md-center">
                        <Nav.Link href="#home" className="mx-2 border-bottom border-md-0 py-2 fw-bold" style={{ color: '#0D3563', fontSize: '14px' }}>HOME</Nav.Link>
                        <Nav.Link href="#about" className="mx-2 border-bottom border-md-0 py-2" style={{ color: '#626262', fontSize: '14px' }}>ABOUT US</Nav.Link>
                        <Nav.Link href="#services" className="mx-2 border-bottom border-md-0 py-2" style={{ color: '#626262', fontSize: '14px' }}>SERVICES</Nav.Link>
                        <Nav.Link href="#faculties" className="mx-2 border-bottom border-md-0 py-2" style={{ color: '#626262', fontSize: '14px' }}>FACULTIES</Nav.Link>
                        <Nav.Link href="#portfolio" className="mx-2 border-bottom border-md-0 py-2" style={{ color: '#626262', fontSize: '14px' }}>PORTFOLIO</Nav.Link>
                        <Nav.Link href="#contact" className="mx-2 border-bottom border-md-0 py-2" style={{ color: '#626262', fontSize: '14px' }}>CONTACT US</Nav.Link>
                        <Nav.Link onClick={onLogout} className="mx-2 py-2" style={{ cursor: 'pointer', color: '#626262', fontSize: '14px' }}>LOGOUT</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default Header;
