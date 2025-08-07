// src/pages/AdminOrders.jsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOrders, updateOrder } from '../store/ordersSlice';
import { Table, Button, Spinner, Alert, Badge } from 'react-bootstrap';
import { Head } from '../components/Head';

export default function AdminOrders() {
  const dispatch = useDispatch();
  const { list, status, error } = useSelector((state) => state.orders);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchOrders());
    }
  }, [status, dispatch]);

  const changeStatus = (id, next) => {
    dispatch(updateOrder({ id, status: next }));
  };

  if (status === 'loading') {
    return (
      <>
        <Head
          title="Cargando Pedidos – Admin"
          description="Cargando lista de pedidos en el panel de administración."
        />
        <div className="d-flex justify-content-center my-5">
          <Spinner role="status" aria-label="Cargando pedidos" />
        </div>
      </>
    );
  }

  if (status === 'failed') {
    return (
      <>
        <Head
          title="Error al Cargar Pedidos – Admin"
          description="Hubo un problema al obtener los pedidos."
        />
        <Alert variant="danger" className="my-3" aria-live="assertive">
          {error}
        </Alert>
      </>
    );
  }

  return (
    <>
      <Head
        title="Gestión de Pedidos – Admin"
        description="Panel de administración para ver y actualizar el estado de los pedidos."
        keywords="admin, pedidos, gestión, ecommerce"
      />

      <h2 className="my-4">Gestión de Pedidos</h2>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>ID</th>
            <th>Productos</th>
            <th>Cantidad</th>
            <th>Total</th>
            <th>Estado</th>
            <th>Ent. aprox.</th>
            <th>Fecha Orden</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {list.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.items.map((i) => i.title).join(', ')}</td>
              <td>{order.items.length}</td>
              <td>${Number(order.total || 0).toFixed(2)}</td>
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
              <td>
                {order.status === 'Pending' && (
                  <Button
                    size="sm"
                    onClick={() => changeStatus(order.id, 'Shipped')}
                    aria-label={`Marcar pedido ${order.id} como enviado`}
                  >
                    Marcar Enviado
                  </Button>
                )}
                {order.status === 'Shipped' && (
                  <Button
                    size="sm"
                    onClick={() => changeStatus(order.id, 'Delivered')}
                    aria-label={`Marcar pedido ${order.id} como entregado`}
                  >
                    Marcar Entregado
                  </Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
}
