import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { Navbar, Nav, Container, Button, Badge } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { Head } from './Head';  // ← IMPORTA Head

export default function ClientLayout() {
  const { isLogged, user, logout } = useAuth();
  const { items: cartItems } = useCart();
  const navigate = useNavigate();

  return (
    <>
      <Head
        title="Electronova Store"
        description="Tu tienda de tecnología favorita: explora, compra y disfruta."
        keywords="electronova, tienda, tecnología, ecommerce"
      />
      <Navbar bg="light" expand="lg" className="mb-4">
        <Container>
          <Navbar.Brand as={NavLink} to="/">Electronova</Navbar.Brand>
          <Navbar.Toggle aria-controls="client-navbar-nav" />
          <Navbar.Collapse id="client-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link as={NavLink} to="/">Home</Nav.Link>
              <Nav.Link as={NavLink} to="/cart" aria-label="Ver carrito">
                🛒 <Badge bg="danger" pill>{cartItems.length}</Badge>
              </Nav.Link>
              <Nav.Link as={NavLink} to="/orders">Mis Compras</Nav.Link>
            </Nav>
            <Nav>
              {!isLogged ? (
                <Button
                  variant="outline-primary"
                  onClick={() => navigate('/login')}
                  aria-label="Ingresar"
                >
                  Ingresar
                </Button>
              ) : (
                <>
                  <span className="me-2">Hola, {user.username}</span>
                  <Button
                    variant="outline-secondary"
                    onClick={() => {
                      logout();
                      navigate('/');
                    }}
                    aria-label="Cerrar sesión"
                  >
                    Cerrar sesión
                  </Button>
                </>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <Container>
        <Outlet />
      </Container>
    </>
  );
}
