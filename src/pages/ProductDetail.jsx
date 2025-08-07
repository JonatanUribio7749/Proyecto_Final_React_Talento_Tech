// src/pages/ProductDetail.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Card, Button, Spinner, Alert } from 'react-bootstrap';
import { useCart } from '../contexts/CartContext';
import { toast } from 'react-toastify';
import { Head } from '../components/Head';

const API_URL = 'https://68883cfaadf0e59551b94d32.mockapi.io/Products';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState('');

  useEffect(() => {
    setLoading(true);
    axios
      .get(`${API_URL}/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => setError(err.message || 'Error desconocido'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <>
        <Head
          title="Cargando Producto – Electronova Store"
          description="Obteniendo detalles del producto seleccionado."
        />
        <Container className="d-flex justify-content-center my-5">
          <Spinner animation="border" role="status" aria-label="Cargando producto" />
        </Container>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Head
          title="Error Producto – Electronova Store"
          description={`Error al cargar el producto: ${error}`}
        />
        <Container className="m-5">
          <Alert variant="danger" aria-live="assertive">
            Error cargando el producto: {error}
          </Alert>
        </Container>
      </>
    );
  }

  if (!product || !product.id) {
    return (
      <>
        <Head
          title="Producto No Encontrado – Electronova Store"
          description="No se encontró el producto solicitado."
        />
        <Container className="m-5">
          <Alert variant="warning" aria-live="polite">
            Producto no encontrado
          </Alert>
        </Container>
      </>
    );
  }

  // Elegimos primero imageUrl (de MockAPI), si no, Picsum como fallback
  const imageSrc = product.imageUrl?.trim()
    ? product.imageUrl
    : `https://picsum.photos/seed/${encodeURIComponent(product.id)}/600/400`;

  return (
    <>
      <Head
        title={`${product.title} – Electronova Store`}
        description={product.description?.slice(0, 150)}
        keywords={`Electronova, producto, ${product.title}`}
      />
      <Container className="py-5">
        <Card className="shadow-sm">
          {/* Imagen del producto */}
          <Card.Img
            variant="top"
            src={imageSrc}
            alt={product.title}
            style={{ maxHeight: '400px', objectFit: 'cover' }}
            onError={(e) => {
              // Si falla la carga (CORS, 404…), cae a Picsum
              e.currentTarget.onerror = null;
              e.currentTarget.src = `https://picsum.photos/seed/${encodeURIComponent(product.id)}/600/400`;
            }}
          />

          <Card.Body>
            <Card.Title as="h2">{product.title}</Card.Title>
            <Card.Text className="text-muted mb-4">
              {product.description}
            </Card.Text>
            <h4 className="text-primary mb-4">Precio: ${product.price}</h4>
            <div className="d-flex">
              <Button
                variant="success"
                className="me-2"
                onClick={() => {
                  addToCart(product);
                  toast.info('Añadido al carrito');
                }}
                aria-label="Agregar al carrito"
              >
                Agregar al carrito
              </Button>
              <Button
                variant="secondary"
                onClick={() => navigate(-1)}
                aria-label="Volver"
              >
                Volver
              </Button>
            </div>
          </Card.Body>
        </Card>
      </Container>
    </>
  );
}
