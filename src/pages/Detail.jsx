// src/pages/Detail.jsx
import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { getItem } from '../store/itemsSlice';
import { Card, Button, Spinner, Alert, Container } from 'react-bootstrap';
import { Head } from '../components/Head';

export default function Detail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const {
    items,
    currentItem,
    status,
    error,
  } = useSelector((state) => state.items);

  // Buscamos en local o usamos el que trae el thunk getItem
  const local = items.find((i) => String(i.id) === id);
  const item = local || currentItem;

  useEffect(() => {
    if (!local) {
      dispatch(getItem(id));
    }
  }, [dispatch, id, local]);

  // Loading
  if (status === 'loading') {
    return (
      <>
        <Head
          title="Cargando Detalle – Electronova Store"
          description="Cargando detalles del producto..."
        />
        <Container className="d-flex justify-content-center my-5">
          <Spinner animation="border" role="status" aria-label="Cargando detalle" />
        </Container>
      </>
    );
  }

  // Error
  if (status === 'failed') {
    return (
      <>
        <Head
          title="Error Detalle – Electronova Store"
          description={`Error al cargar detalle: ${error}`}
        />
        <Container className="m-5">
          <Alert variant="danger" aria-live="assertive">
            Error: {error}
          </Alert>
        </Container>
      </>
    );
  }

  // No existe el item
  if (!item) {
    return (
      <>
        <Head
          title="Producto No Encontrado – Electronova Store"
          description="No se encontró el producto solicitado."
        />
        <Container className="m-5">
          <Alert variant="warning" aria-live="polite">
            Ítem no encontrado
          </Alert>
        </Container>
      </>
    );
  }

  // Calculamos la URL de la imagen
  const imageSrc = item.imageUrl?.trim()
    ? item.imageUrl
    : `https://picsum.photos/seed/${encodeURIComponent(item.id)}/600/400`;

  return (
    <>
      <Head
        title={`${item.title} – Electronova Store`}
        description={item.description?.slice(0, 150)}
        keywords={`Electronova, producto, ${item.title}`}
      />
      <Container className="py-4">
        <Card className="my-4">
          {/* Imagen con fallback onError */}
          <Card.Img
            variant="top"
            src={imageSrc}
            alt={item.title}
            style={{ maxHeight: '400px', objectFit: 'cover' }}
            onError={(e) => {
              // si falla la carga, forzamos un fallback
              console.warn('Imagen no cargó:', imageSrc);
              e.currentTarget.onerror = null;
              e.currentTarget.src = `https://picsum.photos/seed/${encodeURIComponent(item.id)}/600/400`;
            }}
          />

          <Card.Header as="h2">{item.title}</Card.Header>
          <Card.Body>
            <Card.Text>{item.description}</Card.Text>
            <p>
              <strong>Precio:</strong> ${item.price}
            </p>
            <div className="d-flex">
              <Link
                to={`/items/${id}/edit`}
                className="btn btn-warning me-2"
                aria-label="Editar producto"
              >
                Editar
              </Link>
              <Link
                to="/items"
                className="btn btn-secondary"
                aria-label="Volver al listado de productos"
              >
                Volver
              </Link>
            </div>
          </Card.Body>
        </Card>
      </Container>
    </>
  );
}
