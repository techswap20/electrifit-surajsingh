// src/pages/accessories/Accessories.jsx
import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Form, Badge, InputGroup, Pagination } from 'react-bootstrap';
import { HeartFill, Cart3 } from 'react-bootstrap-icons';
import 'bootstrap/dist/css/bootstrap.min.css';
import CenterWrapper from '../../components/CenterWrapper';
import { getImageUrl } from '../../utils/imageHelper';
import './Accessories.css'; // optional

const Accessories = ({ onAddToCart = () => {} }) => {
  const [sortBy, setSortBy] = useState('featured');

  // Electrical Accessories Products (realistic for India market)
  const products = [
    {
      id: 1,
      name: "Havells Modular Switch 6A (White)",
      price: 68,
      rating: 4.8,
      image: "https://tiimg.tistatic.com/fp/4/007/756/220-voltage-50-hertz-rectangular-polycarbonate-electrical-modular-switch-board-631.jpg",
      tag: "Best Seller"
    },
    {
      id: 2,
      name: "Philips 9W LED Bulb Cool White (Pack of 2)",
      price: 169,
      rating: 4.7,
      image: "https://m.media-amazon.com/images/I/714h9p+w6DL._AC_UF894,1000_QL80_.jpg",
      tag: "Energy Saver"
    },
    {
      id: 3,
      name: "Havells 4+1 Spike Guard Power Strip with USB",
      price: 299,
      rating: 4.6,
      image: "https://m.media-amazon.com/images/I/51kEmJR59pS._AC_UF1000,1000_QL80_.jpg",
      tag: "Surge Protection"
    },
    {
      id: 4,
      name: "Anchor Roma Modular Socket 6A",
      price: 85,
      rating: 4.5,
      image: "https://5.imimg.com/data5/ANDROID/Default/2023/11/359778594/CR/CL/DN/36212618/product-jpeg-500x500.jpg",
      tag: "Durable"
    },
    {
      id: 5,
      name: "Finolex 1.5 sq mm House Wire (90m Coil)",
      price: 1450,
      rating: 4.9,
      image: "https://m.media-amazon.com/images/I/8148vXGqzpL.jpg",
      tag: "FR PVC"
    },
    {
      id: 6,
      name: "Syska 12W LED Bulb Warm White",
      price: 119,
      rating: 4.6,
      image: "https://m.media-amazon.com/images/I/613eGak+t1L._AC_UF894,1000_QL80_.jpg"
    },
    {
      id: 7,
      name: "Polycab 2.5 sq mm Flexible Wire (90m)",
      price: 1950,
      rating: 4.8,
      image: "https://www.eurjasolutions.com/wp-content/uploads/2020/09/Wires11.jpg"
    },
    // Add more products here...
  ];

  return (
    <div className="accessories-page py-5 bg-light">
      <CenterWrapper>
        {/* Header */}
        <div className="text-center mb-5">
          <h1 className="display-4 fw-bold">Electrical Accessories</h1>
          <p className="lead text-muted">
            Choose from wide range of best Switches, Sockets, Bulbs, Wires, Extension Boards & more.
          </p>
        </div>

        {/* Search + Sort */}
        <Row className="mb-4 align-items-center">
          <Col lg={4} md={6} className="mb-3 mb-md-0">
            <InputGroup>
              <Form.Control placeholder="Search Electrical Items..." />
              <Button variant="outline-secondary">Search</Button>
            </InputGroup>
          </Col>
          <Col lg={4} md={3} className="text-center mb-3 mb-md-0">
            <h5 className="mb-0">15,000+ Electrical Products</h5>
          </Col>
          <Col lg={4} md={3} className="text-md-end">
            <Form.Select value={sortBy} onChange={e => setSortBy(e.target.value)}>
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </Form.Select>
          </Col>
        </Row>

        <Row>
          {/* Sidebar Filters - Electrical Theme */}
          <Col lg={3} className="mb-5 mb-lg-0">
            <div className="mb-4">
              <h5>Brand</h5>
              <Form.Control placeholder="Search Brand..." className="mb-2" />
              {['Havells', 'Anchor', 'Philips', 'Syska', 'Finolex', 'Polycab'].map(brand => (
                <Form.Check key={brand} type="checkbox" label={brand} className="mb-1" />
              ))}
            </div>

            <div className="mb-4">
              <h5>Type</h5>
              {['Modular Switches', 'LED Bulbs', 'Extension Boards', 'Sockets', 'Wires & Cables', 'MCB & DB'].map(type => (
                <Form.Check key={type} type="checkbox" label={type} className="mb-1" />
              ))}
            </div>

            <div className="mb-4">
              <h5>Category</h5>
              {['Lighting', 'Wiring Accessories', 'Power Distribution', 'Safety Devices'].map(cat => (
                <Form.Check key={cat} type="checkbox" label={cat} className="mb-1" />
              ))}
            </div>

            <div className="mb-4">
              <h5>Price Range</h5>
              {['Below ₹100', '₹100-₹500', '₹500-₹2000', 'Above ₹2000'].map(range => (
                <Form.Check key={range} type="radio" name="price" label={range} className="mb-1" />
              ))}
            </div>

            <Button variant="danger" className="w-100 mt-3">Clear Filters</Button>
          </Col>

          {/* Products Grid */}
          <Col lg={9}>
            <Row xs={1} sm={2} md={3} className="g-4">
              {products.map(product => (
                <Col key={product.id}>
                  <Card className="product-card h-100 border-0 shadow-sm text-center position-relative">
                    {product.tag && (
                      <Badge bg="danger" className="position-absolute top-0 start-0 m-2 px-3 py-2">
                        {product.tag}
                      </Badge>
                    )}

                    <Card.Img
                      variant="top"
                      src={getImageUrl(product.image)}
                      alt={product.name}
                      className="p-3"
                      style={{ height: '220px', objectFit: 'contain' }}
                    />

                    <Card.Body>
                      <Card.Title as="h6" className="mb-2">
                        {product.name}
                      </Card.Title>
                      <h5 className="text-danger fw-bold">₹{product.price}</h5>
                      <div className="stars mb-3 text-warning">
                        {'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5 - Math.floor(product.rating))}
                      </div>
                    </Card.Body>

                    <div className="position-absolute top-0 end-0 m-2 d-flex flex-column gap-2">
                      <Button variant="light" size="sm" className="rounded-circle p-2 shadow-sm">
                        <HeartFill className="text-danger" />
                      </Button>
                    </div>

                    <Button variant="outline-warning" className="m-3">
                      <Cart3 className="me-2" /> Add to Cart
                    </Button>
                  </Card>
                </Col>
              ))}
            </Row>

            {/* Pagination */}
            <div className="d-flex justify-content-center mt-5">
              <Pagination>
                <Pagination.Prev />
                <Pagination.Item active>1</Pagination.Item>
                <Pagination.Item>2</Pagination.Item>
                <Pagination.Item>3</Pagination.Item>
                <Pagination.Next />
              </Pagination>
            </div>
          </Col>
        </Row>
      </CenterWrapper>
    </div>
  );
};

export default Accessories;