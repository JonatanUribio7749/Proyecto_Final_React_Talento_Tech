// src/pages/List.jsx
import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { getItems, removeItem } from '../store/itemsSlice';
import {
  Table,
  Button,
  Modal,
  Alert,
  Spinner,
  Container
} from 'react-bootstrap';
import { Link } from 'react-router-dom';
import useToggle from '../hooks/useToggle';
import { Head } from '../components/Head';  // ← IMPORTA EL COMPONENTE Head

export default function List() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.items);

  const [showModal, openModal, , closeModal] = useToggle(false);
  const [selectedId, setSelectedId] = useState(null);
  const [success, setSuccess] = useState('');

  // Carga inicial
  useEffect(() => {
    if (status === 'idle') {
      dispatch(getItems())
        .unwrap()
        .catch(() => {
          toast.error('Error al cargar ítems');
        });
    }
  }, [status, dispatch]);

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    openModal();
  };

  const handleConfirmDelete = async () => {
    try {
      await dispatch(removeItem(selectedId)).unwrap();
      setSuccess('Ítem eliminado con éxito');
      toast.success('Ítem eliminado con éxito');
    } catch {
      toast.error('Error al eliminar ítem');
    } finally {
      closeModal();
      setTimeout(() => setSuccess(''), 1500);
    }
  };

  // Vista de carga
  if (status === 'loading') {
    return (
      <>
        <Head
          title="Cargando Ítems – Admin"
          description="Obteniendo el listado de ítems para administración."
        />
        <Container className="text-center my-5">
          <Spinner animation="border" role="status" aria-label="Cargando ítems" />
        </Container>
      </>
    );
  }

  // Vista de error
  if (status === 'failed') {
    return (
      <>
        <Head
          title="Error Listado – Admin"
          description={`Error al cargar ítems: ${error}`}
        />
        <Alert variant="danger" className="my-3" aria-live="assertive">
          Error: {error}
        </Alert>
      </>
    );
  }

  // Vista principal
  return (
    <>
      <Head
        title="Listado de Ítems – Admin"
        description="Consulta y gestión de los ítems disponibles en la tienda."
        keywords="admin, listado ítems, gestión productos"
      />

      <Container className="py-4">
        <h1>Listado de Ítems</h1>
        {success && (
          <Alert variant="success" className="my-3" aria-live="polite">
            {success}
          </Alert>
        )}

        <Table striped bordered hover>
          <thead>
            <tr>
              <th>ID</th>
              <th>Título</th>
              <th>Precio</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.title}</td>
                <td>${item.price}</td>
                <td>
                  <Link
                    to={`/admin/items/${item.id}`}
                    className="btn btn-sm btn-info me-2"
                    aria-label={`Ver detalles de ${item.title}`}
                  >
                    Ver
                  </Link>
                  <Link
                    to={`/admin/items/${item.id}/edit`}
                    className="btn btn-sm btn-warning me-2"
                    aria-label={`Editar ${item.title}`}
                  >
                    Editar
                  </Link>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDeleteClick(item.id)}
                    aria-label={`Eliminar ${item.title}`}
                  >
                    Eliminar
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>

        {/* Modal de confirmación */}
        <Modal
          show={showModal}
          onHide={closeModal}
          aria-labelledby="confirm-delete-title"
        >
          <Modal.Header closeButton>
            <Modal.Title id="confirm-delete-title">
              Confirmar eliminación
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            ¿Seguro que deseas eliminar este ítem?
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant="secondary"
              onClick={closeModal}
              aria-label="Cancelar eliminación"
            >
              Cancelar
            </Button>
            <Button
              variant="danger"
              onClick={handleConfirmDelete}
              aria-label="Confirmar eliminación"
            >
              Eliminar
            </Button>
          </Modal.Footer>
        </Modal>
      </Container>
    </>
  );
}
