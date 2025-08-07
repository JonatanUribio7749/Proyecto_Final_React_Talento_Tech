// src/pages/Cart.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useCart } from '../contexts/CartContext';
import { createOrder } from '../store/ordersSlice';
import {
  Button,
  Table,
  Modal,
  Badge,
  Spinner,
  Alert
} from 'react-bootstrap';
import { toast } from 'react-toastify';
import { Head } from '../components/Head';  // ← IMPORTA EL COMPONENTE Head

export default function CartPage() {
  const { items, removeFromCart, clearCart } = useCart();
  const [showModal, setShowModal] = useState(false);
  const [loadingOrder, setLoadingOrder] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Suma de precios
  const total = items.reduce((sum, p) => sum + Number(p.price), 0);

  const handleCheckout = () => {
    if (!items.length) {
      toast.info('El carrito está vacío');
      return;
    }
    setShowModal(true);
  };

  const handleConfirm = async () => {
    setLoadingOrder(true);
    try {
      const payload = {
        items,
        total: Number(total.toFixed(2)),
        orderDate: new Date().toISOString()
      };
      const result = await dispatch(createOrder(payload)).unwrap();
      toast.success(`Compra confirmada (ID: ${result.id})`);
      clearCart();
      setShowModal(false);
      navigate('/orders');
    } catch (err) {
      console.error(err);
      toast.error(`Error creando la orden: ${err.message}`);
    } finally {
      setLoadingOrder(false);
    }
  };

  // Vista cuando el carrito está vacío
  if (!items.length) {
    return (
      <>
        <Head
          title="Carrito Vacío – Electronova Store"
          description="No tienes artículos en tu carrito de compras."
        />
        <p className="my-5 text-center">Tu carrito está vacío.</p>
      </>
    );
  }

  // Vista principal con la lista de ítems
  return (
    <>
      <Head
        title="Mi Carrito – Electronova Store"
        description="Revisa los artículos en tu carrito antes de finalizar la compra."
        keywords="carrito, compras, electronova, ecommerce"
      />

      <h2 className="my-4">Mi Carrito</h2>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Título</th>
            <th>Precio</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {items.map((p, idx) => (
            <tr key={`${p.id}-${idx}`}>
              <td>{p.title}</td>
              <td>${p.price}</td>
              <td>
                <Button
                  size="sm"
                  variant="outline-danger"
                  onClick={() => removeFromCart(p.id)}
                  aria-label={`Quitar ${p.title} del carrito`}
                >
                  Quitar
                </Button>
              </td>
            </tr>
          ))}
          <tr>
            <td className="text-end"><strong>Total:</strong></td>
            <td colSpan={2}>
              <Badge bg="success" pill className="fs-6">
                ${total.toFixed(2)}
              </Badge>
            </td>
          </tr>
        </tbody>
      </Table>

      <div className="d-flex justify-content-between">
        <Button variant="danger" onClick={clearCart}>
          Vaciar carrito
        </Button>
        <Button variant="primary" onClick={handleCheckout}>
          Finalizar compra
        </Button>
      </div>

      {/* Modal de confirmación */}
      <Modal
        show={showModal}
        onHide={() => setShowModal(false)}
        centered
        aria-labelledby="confirm-purchase-title"
      >
        <Modal.Header closeButton>
          <Modal.Title id="confirm-purchase-title">
            Resumen de tu compra
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <ul className="list-unstyled">
            {items.map((p, i) => (
              <li key={`${p.id}-ticket-${i}`} className="mb-2">
                {p.title} — <strong>${p.price}</strong>
              </li>
            ))}
          </ul>
          <hr />
          <p className="text-end">
            <strong>Total a pagar: </strong>${total.toFixed(2)}
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => setShowModal(false)}
            disabled={loadingOrder}
            aria-label="Cancelar compra"
          >
            Cancelar
          </Button>
          <Button
            variant="success"
            onClick={handleConfirm}
            disabled={loadingOrder}
            aria-label="Confirmar compra"
          >
            {loadingOrder ? (
              <>
                <Spinner
                  as="span"
                  animation="border"
                  size="sm"
                  className="me-2"
                />
                Procesando…
              </>
            ) : (
              'Confirmar compra'
            )}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
