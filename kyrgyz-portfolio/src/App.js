import React, { useState } from "react";
import { Container, Row, Col, Button, Card, Modal, Form, Navbar, Nav } from "react-bootstrap";
import { FaMapMarkerAlt, FaMountain, FaImage } from "react-icons/fa";

function App() {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");

  const [cards] = useState([
    {
      title: "Иссык-Куль",
      desc: "Главное озеро Кыргызстана",
      icon: <FaMapMarkerAlt />
    },
    {
      title: "Каракол",
      desc: "Горнолыжный курорт",
      icon: <FaMountain />
    },
    {
      title: "Суусамыр",
      desc: "Красивые горные долины",
      icon: <FaImage />
    }
  ]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      alert("Email не может быть пустым!");
      return;
    }

    alert("Форма отправлена: " + email);
    setShow(false);
    setEmail("");
  };

  return (
    <div>

      {/* NAVBAR */}
      <Navbar bg="primary" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand>Kyrgyz Portfolio</Navbar.Brand>
          <Nav className="ms-auto">
            <Nav.Link href="#">Home</Nav.Link>
            <Nav.Link href="#">Projects</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      {/* HERO */}
      <Container className="text-center mt-5">
        <h1 className="fw-bold text-primary">
          Discover Kyrgyzstan
        </h1>
        <p>Modern React + Bootstrap UI Project</p>

        <Button variant="primary" onClick={() => setShow(true)}>
          Open Form
        </Button>
      </Container>

      {/* CARDS */}
      <Container className="mt-5">
        <Row>
          {cards.map((item, index) => (
            <Col md={4} key={index} className="mb-3">
              <Card className="shadow-lg hover-card">
                <Card.Body className="text-center">
                  <div style={{ fontSize: "30px" }}>
                    {item.icon}
                  </div>
                  <Card.Title>{item.title}</Card.Title>
                  <Card.Text>{item.desc}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* MODAL */}
      <Modal show={show} onHide={() => setShow(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Contact Form</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group>
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Form.Group>

            <Button className="mt-3" type="submit" variant="success">
              Submit
            </Button>
          </Form>
        </Modal.Body>
      </Modal>

    </div>
  );
}

export default App;