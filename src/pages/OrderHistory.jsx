// src/pages/OrderHistory.jsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOrders } from '../store/ordersSlice';
import { Table, Badge, Spinner, Alert } from 'react-bootstrap';
import { Head } from '../components/Head';

export default function OrderHistory() {
  const dispatch = useDispatch();
  const { list, status, error } = useSelector((state) => state.orders);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchOrders());
    }
  }, [status, dispatch]);

  if (status === 'loading') {
    return (
      <>
        <Head
          title="Cargando Historial – Electronova Store"
          description="Cargando tus compras recientes."
        />
        <div className="d-flex justify-content-center my-5">
          <Spinner role="status" aria-label="Cargando historial de pedidos" />
        </div>
      </>
    );
  }

  if (status === 'failed') {
    return (
      <>
        <Head
          title="Error Historial – Electronova Store"
          description={`Error al obtener historial de compras: ${error}`}
        />
        <Alert variant="danger" className="my-3" aria-live="assertive">
          {error}
        </Alert>
      </>
    );
  }

  if (!list.length) {
    return (
      <>
        <Head
          title="Sin Compras – Electronova Store"
          description="Aún no has realizado ninguna compra."
        />
        <p className="my-5 text-center">No tienes compras aún.</p>
      </>
    );
  }

  return (
    <>
      <Head
        title="Historial de Compras – Electronova Store"
        description="Revisa el estado y detalles de tus compras anteriores."
        keywords="historial, compras, pedidos, electronova"
      />
      <Table striped bordered hover className="my-4">
        <thead>
          <tr>
            <th>ID</th>
            <th>Productos</th>
            <th>Total</th>
            <th>Estado</th>
            <th>Entrega aprox.</th>
            <th>Fecha</th>
          </tr>
        </thead>
        <tbody>
          {list.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>
                {order.items
                  .map((item) => item.title)
                  .join(', ')}
              </td>
              <td>
                ${Number(order.total || 0).toFixed(2)}
              </td>
              <td>
                <Badge
                  bg={
                    order.status === 'Pending'
                      ? 'warning'
                      : order.status === 'Shipped'
                      ? 'info'
                      : 'success'
                  }
                  aria-label={`Estado: ${order.status}`}
                >
                  {order.status}
                </Badge>
              </td>
              <td>{order.estimatedDate || '—'}</td>
              <td>{new Date(order.orderDate).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
}
