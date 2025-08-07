import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Container, Navbar, Nav } from 'react-bootstrap';
import styled from 'styled-components';
import { Head } from './Head';  // ← IMPORTA Head

// Estilos opcionales para el contenido
const Main = styled.main`
  padding: 2rem 0;
`;

export default function PublicLayout() {
  return (
    <>
      <Head
        title="Electronova Store"
        description="Bienvenido a Electronova: explora lo último en tecnología."
        keywords="electronova, público, tecnología, ecommerce"
      />
      {/* Navbar público */}
      <Navbar bg="light" expand="lg">
        <Container>
          <Navbar.Brand as={Link} to="/">Electronova</Navbar.Brand>
          <Navbar.Toggle aria-controls="public-navbar-nav" />
          <Navbar.Collapse id="public-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link as={Link} to="/login">Iniciar sesión</Nav.Link>
              <Nav.Link as={Link} to="/">Inicio</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Contenido de la ruta */}
      <Container>
        <Main>
          <Outlet />
        </Main>
      </Container>

      {/* Footer sencillo */}
      <footer className="text-center py-4">
        <small>© {new Date().getFullYear()} Electronova Store. Todos los derechos reservados.</small>
      </footer>
    </>
  );
}
