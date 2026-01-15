import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import InfoSection from '../components/InfoSection';
import LoginForm from '../components/LoginForm';
import Footer from '../components/Footer';

const Login = ({ onLoginSuccess }) => {
    return (
        <div className="d-flex flex-column min-vh-100" style={{ backgroundColor: '#e4e4e4' }}>
            <Container className="flex-grow-1">
                <Row className="h-100">
                    <Col md={6} className="h-100">
                        <InfoSection />
                    </Col>
                    <Col md={6} className="h-100">
                        <LoginForm onLoginSuccess={onLoginSuccess} />
                    </Col>
                </Row>
            </Container>
            <Footer />
        </div>
    );
};

export default Login;
