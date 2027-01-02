import { Container, Row, Col, Button, Card } from "react-bootstrap";
import { Link } from 'react-router-dom';
import heroImage from '../../assets/hero-aba-session.jpg';
import './HomePage.css';

export default function HomePage(){
    const features = [
        {
            icon: "👤",
            title: "Create Account",
            description: "Sign up with an email and password to open your dashboard, then add the behaviors you want to track."
        },
        {
            icon: "📊",
            title: "Record Data",
            description: "Give each behavior one of four ABA measurements (frequency, duration, latency or interval), then record it with a counter and a timer."
        },
        {
            icon: "📋",
            title: "Review Recordings",
            description: "See the count and time from each recording in a list. Charts aren't built yet."
        },
        {
            icon: "📤",
            title: "Share Results",
            description: "Planned, but not built yet: sharing behaviors with therapists and others who help."
        }
    ];

    return(
        <>
            {/* Hero Section */}
            <Container fluid className="hero-section py-5">
                <Container>
                    <Row className="align-items-center min-vh-75">
                        <Col lg={6} className="hero-content">
                            <h1 className="display-4 fw-bold mb-4">
                                Start Your Journey to Better 
                                <span className="text-primary"> ABA Outcomes</span>
                            </h1>
                            <p className="lead mb-4">
                                Data collection for Applied Behavior Analysis (ABA), in and out of therapy sessions. 
                                Choose a behavior, count it, time it, and keep the recordings together.
                            </p>
                            <div className="hero-buttons">
                                <Button variant="primary" size="lg" as={Link} to='/signup' className="me-3">
                                    Get Started
                                </Button>
                                <Button variant="outline-primary" size="lg" as={Link} to='/recordings'>
                                    Learn More
                                </Button>
                            </div>
                        </Col>
                        <Col lg={6} className="text-center">
                            <img 
                                src={heroImage}
                                alt="Professional ABA therapy session" 
                                className="img-fluid rounded shadow-lg hero-image"
                            />
                        </Col>
                    </Row>
                </Container>
            </Container>

            {/* How It Works Section */}
            <Container className="py-5">
                <Row>
                    <Col lg={12} className="text-center mb-5">
                        <h2 className="display-5 fw-bold">How Journey Works</h2>
                        <p className="lead text-muted">
                            Three steps that work today, and one that's still planned
                        </p>
                    </Col>
                </Row>
                
                <Row>
                    {features.map((feature, index) => (
                        <Col md={6} lg={3} className="mb-4" key={index}>
                            <Card className="h-100 text-center border-0 shadow-sm feature-card">
                                <Card.Body className="p-4">
                                    <div className="feature-icon mb-3">
                                        <span style={{ fontSize: '3rem' }}>{feature.icon}</span>
                                    </div>
                                    <h4 className="fw-bold mb-3">{feature.title}</h4>
                                    <p className="text-muted">{feature.description}</p>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>

            {/* Benefits Section */}
            <Container fluid className="bg-light py-5">
                <Container>
                    <Row>
                        <Col lg={6} className="mb-4">
                            <h2 className="display-6 fw-bold mb-4">Why Choose Journey?</h2>
                            <div className="benefits-list">
                                <div className="benefit-item mb-3 d-flex align-items-start">
                                    <span className="text-primary me-3" style={{ fontSize: '1.5rem' }}>✓</span>
                                    <div>
                                        <h5 className="fw-bold">Four ABA Measurements</h5>
                                        <p className="text-muted mb-0">Frequency, duration, latency and interval recording, each explained with an example on the ABA Methods page.</p>
                                    </div>
                                </div>
                                <div className="benefit-item mb-3 d-flex align-items-start">
                                    <span className="text-primary me-3" style={{ fontSize: '1.5rem' }}>✓</span>
                                    <div>
                                        <h5 className="fw-bold">Counter and Timer</h5>
                                        <p className="text-muted mb-0">Count a behavior and time it on the same page, then save both as one recording.</p>
                                    </div>
                                </div>
                                <div className="benefit-item mb-3 d-flex align-items-start">
                                    <span className="text-primary me-3" style={{ fontSize: '1.5rem' }}>✓</span>
                                    <div>
                                        <h5 className="fw-bold">Made for Time Between Sessions</h5>
                                        <p className="text-muted mb-0">The idea came from a former ABA therapist who saw how hard it was for parents to track behaviors outside of sessions.</p>
                                    </div>
                                </div>
                            </div>
                        </Col>
                        <Col lg={6} className="text-center">
                            <div className="stats-container p-4">
                                <Row>
                                    <Col sm={6} className="mb-4">
                                        <div className="stat-item">
                                            <h3 className="display-6 fw-bold text-primary">4</h3>
                                            <p className="text-muted">ABA Measurements</p>
                                        </div>
                                    </Col>
                                    <Col sm={6} className="mb-4">
                                        <div className="stat-item">
                                            <h3 className="display-6 fw-bold text-primary">2</h3>
                                            <p className="text-muted">Recording Tools</p>
                                        </div>
                                    </Col>
                                    <Col sm={6} className="mb-4">
                                        <div className="stat-item">
                                            <h3 className="display-6 fw-bold text-primary">React</h3>
                                            <p className="text-muted">Front End</p>
                                        </div>
                                    </Col>
                                    <Col sm={6} className="mb-4">
                                        <div className="stat-item">
                                            <h3 className="display-6 fw-bold text-primary">Express</h3>
                                            <p className="text-muted">Back End</p>
                                        </div>
                                    </Col>
                                </Row>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </Container>

            {/* CTA Section */}
            <Container className="py-5 text-center">
                <Row>
                    <Col lg={8} className="mx-auto">
                        <h2 className="display-5 fw-bold mb-4">Ready to Try Journey?</h2>
                        <p className="lead mb-4">
                            Add a behavior, record it with the counter and timer, and see it in your list.
                        </p>
                        <Button variant="primary" size="lg" as={Link} to='/signup' className="me-3">
                            Get Started
                        </Button>
                        <Button variant="outline-primary" size="lg" as={Link} to='/contactus'>
                            Contact Us
                        </Button>
                    </Col>
                </Row>
            </Container>
        </>    
    )
}