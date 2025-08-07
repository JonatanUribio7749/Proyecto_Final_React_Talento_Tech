// src/pages/Login.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Container, Card, Form, Button, Spinner } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { FaUserCircle } from 'react-icons/fa';
import { Head } from '../components/Head';

const primaryColor = '#569450ff';
const secondaryColor = '#4285f4';

export default function LoginPage() {
  const [form, setForm] = useState({ username: '', password: '', role: 'user' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { username, password, role } = form;
    if (!username.trim() || !password) {
      toast.error('Por favor completa todos los campos.');
      return;
    }
    setLoading(true);
    try {
      await login({ username, password, role });
      toast.success(`¡Bienvenido, ${username}!`);
      navigate(role === 'admin' ? '/admin' : '/');
    } catch (err) {
      toast.error(err.message || 'Error iniciando sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head
        title="Iniciar Sesión – Electronova Store"
        description="Accede con tu cuenta de cliente o administrador para continuar."
        keywords="electronova, login, inicio de sesión, autenticación"
      />

      <Container
        fluid
        className="min-vh-100 d-flex align-items-center justify-content-center p-0"
        style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="shadow-lg rounded-4" style={{ width: '24rem' }}>
            <Card.Body className="p-4">
              <div className="text-center mb-4">
                <FaUserCircle size={48} color={primaryColor} aria-hidden="true" />
                <h2 className="mt-2" style={{ color: primaryColor }}>
                  Electronova
                </h2>
                <p className="text-muted">Innovación que conecta</p>
              </div>

              <Form onSubmit={handleSubmit} aria-label="Formulario de inicio de sesión">
                <Form.Group controlId="username" className="mb-3">
                  <Form.Label>Usuario</Form.Label>
                  <Form.Control
                    type="text"
                    name="username"
                    placeholder="Ingresa tu usuario"
                    value={form.username}
                    onChange={handleChange}
                    disabled={loading}
                    required
                  />
                </Form.Group>

                <Form.Group controlId="password" className="mb-3">
                  <Form.Label>Contraseña</Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    value={form.password}
                    onChange={handleChange}
                    disabled={loading}
                    required
                  />
                </Form.Group>

                <Form.Group controlId="role" className="mb-4" role="radiogroup" aria-label="Selecciona tu rol">
                  <Form.Check
                    inline
                    label="Cliente"
                    name="role"
                    type="radio"
                    id="role-user"
                    value="user"
                    checked={form.role === 'user'}
                    onChange={handleChange}
                    disabled={loading}
                  />
                  <Form.Check
                    inline
                    label="Administrador"
                    name="role"
                    type="radio"
                    id="role-admin"
                    value="admin"
                    checked={form.role === 'admin'}
                    onChange={handleChange}
                    disabled={loading}
                  />
                </Form.Group>

                <Button
                  variant="primary"
                  type="submit"
                  className="w-100 mb-3"
                  disabled={loading}
                  aria-label="Iniciar sesión"
                >
                  {loading ? (
                    <>
                      <Spinner animation="border" size="sm" className="me-2" aria-hidden="true" />
                      Iniciando…
                    </>
                  ) : (
                    'Iniciar Sesión'
                  )}
                </Button>

                <div className="text-center">
                  <a
                    href="/signup"
                    className="text-decoration-none"
                    style={{ color: primaryColor }}
                    aria-label="Enlace para registrarse"
                  >
                    ¿No tienes cuenta? Regístrate
                  </a>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </motion.div>
      </Container>
    </>
  );
}
