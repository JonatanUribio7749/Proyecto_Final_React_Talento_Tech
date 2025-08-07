// src/pages/Home.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Spinner,
  Alert,
  Nav,
  InputGroup,
  Form,
  Pagination
} from 'react-bootstrap';
import { motion } from 'framer-motion';
import { useCart } from '../contexts/CartContext';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { Head } from '../components/Head';

// Endpoints
const PRODUCTS_API = 'https://68883cfaadf0e59551b94d32.mockapi.io/Products';

export default function Home() {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [products, setProducts]   = useState([]);
  const [images, setImages]       = useState({});
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState(null);
  const [search, setSearch]       = useState('');
  const [activeTab, setActiveTab] = useState('All');
  const [page, setPage]           = useState(1);

  const categories = ['All', 'Smartphones', 'Laptops', 'Accessories', 'Cameras'];
  const itemsPerPage = 8;

  useEffect(() => {
    async function fetchData() {
      try {
        const { data: prods } = await axios.get(PRODUCTS_API);
        setProducts(prods);

        const imgMap = {};
        prods.forEach(p => {
          const tag = p.category && p.category !== 'All' ? p.category : p.title;
          imgMap[p.id] = `https://source.unsplash.com/600x400/?${encodeURIComponent(tag)}`;
        });
        setImages(imgMap);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // filtrado por categoría y búsqueda
  const filtered = products.filter(p => {
    const catMatch  = activeTab === 'All' || p.category === activeTab;
    const textMatch = p.title.toLowerCase().includes(search.toLowerCase());
    return catMatch && textMatch;
  });

  // paginación
  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const startIndex = (page - 1) * itemsPerPage;
  const currentItems = filtered.slice(startIndex, startIndex + itemsPerPage);

  if (loading) {
    return (
      <>
        <Head title="Cargando – Electronova Store" description="Cargando productos..." />
        <Container className="d-flex justify-content-center align-items-center vh-100">
          <Spinner animation="border" role="status" aria-label="Cargando productos" />
        </Container>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Head title="Error – Electronova Store" description="No se pudieron cargar los productos." />
        <Alert variant="danger" className="m-5">
          Error al cargar la página: {error}
        </Alert>
      </>
    );
  }

  return (
    <>
      <Head
        title="Inicio – Electronova Store"
        description="Encuentra lo último en tecnología y gadgets de alta calidad."
        keywords="electronova, tecnología, ecommerce"
      />

      <Container className="py-5">
        {/* Hero */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
          <div className="text-center mb-5">
            <h1 className="display-4">Welcome to Electronova Store</h1>
            <p className="lead text-muted">
              Encuentra lo último en tecnología y gadgets de alta calidad.
            </p>
            <Button variant="primary" onClick={() => { setActiveTab('All'); setPage(1); }}>
              Ver todos los productos
            </Button>
          </div>
        </motion.div>

        {/* Búsqueda + pestañas */}
        <Row className="align-items-center mb-4">
          <Col md={6} className="mb-3 mb-md-0">
            <InputGroup>
              <Form.Control
                placeholder="Buscar productos..."
                value={search}
                onChange={e => { setSearch(e.target.value); setPage(1); }}
                aria-label="Buscar productos"
              />
            </InputGroup>
          </Col>
          <Col md={6}>
            <Nav
              variant="tabs"
              activeKey={activeTab}
              onSelect={key => { setActiveTab(key); setPage(1); }}
            >
              {categories.map(cat => (
                <Nav.Item key={cat}>
                  <Nav.Link eventKey={cat}>{cat}</Nav.Link>
                </Nav.Item>
              ))}
            </Nav>
          </Col>
        </Row>

        {/* Grid de productos */}
        <Row xs={1} sm={2} md={3} lg={4} className="g-4">
          {currentItems.length ? (
            currentItems.map(p => (
              <Col key={p.id}>
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.2 }}>
                  <Card className="h-100 shadow-sm rounded">
                    <Card.Img
                      variant="top"
                      src={images[p.id]}
                      onError={e => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = `https://picsum.photos/seed/${p.id}/600/400`;
                      }}
                      alt={p.title}
                      style={{ height: '180px', objectFit: 'cover' }}
                    />
                    <Card.Body className="d-flex flex-column">
                      <Card.Title>{p.title}</Card.Title>
                      <Card.Text className="flex-grow-1 text-muted">
                        {p.description?.length > 80
                          ? `${p.description.slice(0, 80)}...`
                          : p.description}
                      </Card.Text>
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className="fw-bold text-primary">${p.price}</span>
                        <Button variant="info" size="sm" onClick={() => navigate(`/product/${p.id}`)}>
                          Ver detalles
                        </Button>
                      </div>
                      <Button variant="success" onClick={() => { addToCart(p); toast.info('Añadido al carrito'); }}>
                        Agregar al carrito
                      </Button>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Col>
            ))
          ) : (
            <Col>
              <Alert variant="info">No se encontraron productos.</Alert>
            </Col>
          )}
        </Row>

        {/* Paginación */}
        {totalPages > 1 && (
          <Pagination className="justify-content-center mt-4">
            <Pagination.Prev
              onClick={() => setPage(prev => Math.max(prev - 1, 1))}
              disabled={page === 1}
            />
            {[...Array(totalPages)].map((_, idx) => (
              <Pagination.Item
                key={idx + 1}
                active={page === idx + 1}
                onClick={() => setPage(idx + 1)}
              >
                {idx + 1}
              </Pagination.Item>
            ))}
            <Pagination.Next
              onClick={() => setPage(prev => Math.min(prev + 1, totalPages))}
              disabled={page === totalPages}
            />
          </Pagination>
        )}

        {/* Botón flotante */}
        <Button
          variant="primary"
          size="lg"
          className="position-fixed"
          style={{ bottom: '20px', right: '20px', borderRadius: '50%' }}
          onClick={() => navigate('/cart')}
          aria-label="Ir al carrito"
        >
          🛒
        </Button>
      </Container>
    </>
  );
}
