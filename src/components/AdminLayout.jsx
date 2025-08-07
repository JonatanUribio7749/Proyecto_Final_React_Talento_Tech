import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import { Head } from './Head';  // ← IMPORTA Head

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <>
      <Head
        title="Panel Admin – Electronova Store"
        description="Panel de administración para ver y gestionar productos y órdenes."
        keywords="admin, gestión, productos, órdenes, electronova"
      />
      <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
        <Container>
          <Navbar.Brand as={NavLink} to="/admin">Panel Admin</Navbar.Brand>
          <Navbar.Toggle aria-controls="admin-navbar-nav" />
          <Navbar.Collapse id="admin-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link as={NavLink} to="/admin/items">Productos</Nav.Link>
              <Nav.Link as={NavLink} to="/admin/items/new">Nuevo Producto</Nav.Link>
              <Nav.Link as={NavLink} to="/admin/orders">Órdenes</Nav.Link>
            </Nav>
            <Nav>
              <span className="me-2 text-light">Admin {user.username}</span>
              <Button
                variant="outline-light"
                onClick={() => {
                  logout();
                  navigate('/');
                }}
                aria-label="Cerrar sesión"
              >
                Cerrar sesión
              </Button>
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
