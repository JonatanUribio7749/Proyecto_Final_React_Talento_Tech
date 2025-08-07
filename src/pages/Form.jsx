// src/pages/Form.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Form,
  Button,
  Spinner,
  Alert
} from 'react-bootstrap';
import { toast } from 'react-toastify';
import { Head } from '../components/Head';

const API_URL = 'https://68883cfaadf0e59551b94d32.mockapi.io/Products';

export default function FormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  // Estado del formulario y de errores
  const [form, setForm] = useState({
    title: '',
    description: '',
    price: '',
    imageUrl: ''      // ← agregamos el campo imageUrl
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [errorFetch, setErrorFetch] = useState('');

  // Carga inicial en edición
  useEffect(() => {
    if (!isEdit) return;
    setLoading(true);
    axios.get(`${API_URL}/${id}`)
      .then(res => setForm({
        title: res.data.title,
        description: res.data.description,
        price: res.data.price,
        imageUrl: res.data.imageUrl || ''    // ← cargamos imageUrl si existe
      }))
      .catch(err => setErrorFetch(err.message || 'Error al cargar'))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  // Función de validación manual, ahora incluye imageUrl
  const validate = (values) => {
    const errs = {};
    if (!values.title.trim()) {
      errs.title = 'El título es obligatorio';
    }
    if (!values.description.trim()) {
      errs.description = 'La descripción es obligatoria';
    } else if (values.description.trim().length < 10) {
      errs.description = 'La descripción debe tener al menos 10 caracteres';
    }
    if (values.price === '' || values.price === null) {
      errs.price = 'El precio es obligatorio';
    } else if (isNaN(Number(values.price))) {
      errs.price = 'El precio debe ser un número';
    } else if (Number(values.price) < 0) {
      errs.price = 'El precio no puede ser negativo';
    }
    // Validación de imageUrl
    if (!values.imageUrl.trim()) {
      errs.imageUrl = 'La URL de la imagen es obligatoria';
    } else if (!/^https?:\/\//i.test(values.imageUrl)) {
      errs.imageUrl = 'Debe ser una URL válida (http:// o https://)';
    }
    return errs;
  };

  // Handler de inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  // Envío manual con validación
  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    setErrorFetch('');
    try {
      const payload = {
        title: form.title,
        description: form.description,
        price: form.price,
        imageUrl: form.imageUrl   // ← incluimos imageUrl en el payload
      };
      if (isEdit) {
        await axios.put(`${API_URL}/${id}`, payload);
        toast.success('Producto actualizado con éxito');
      } else {
        await axios.post(API_URL, payload);
        toast.success('Producto creado con éxito');
      }
      navigate('/admin/items');
    } catch (err) {
      setErrorFetch(err.message || 'Error al guardar');
      toast.error(err.message || 'Error al guardar');
    } finally {
      setLoading(false);
    }
  };

  // Vistas de carga/error
  if (loading && !form.title && !isEdit) {
    return (
      <>
        <Head
          title="Cargando formulario – Electronova Store"
          description="Preparando formulario para crear un nuevo producto."
        />
        <Container className="d-flex justify-content-center my-5">
          <Spinner animation="border" role="status" aria-label="Cargando formulario" />
        </Container>
      </>
    );
  }
  if (loading && isEdit && !errorFetch && !form.title) {
    return (
      <>
        <Head
          title="Cargando edición – Electronova Store"
          description="Cargando datos del producto para edición."
        />
        <Container className="d-flex justify-content-center my-5">
          <Spinner animation="border" role="status" aria-label="Cargando formulario" />
        </Container>
      </>
    );
  }
  if (errorFetch) {
    return (
      <>
        <Head
          title="Error Formulario – Electronova Store"
          description={`Error al cargar el formulario: ${errorFetch}`}
        />
        <Container className="m-5">
          <Alert variant="danger" aria-live="assertive">
            {errorFetch}
          </Alert>
        </Container>
      </>
    );
  }

  // Formulario
  return (
    <>
      <Head
        title={isEdit ? 'Editar producto – Electronova Store' : 'Crear producto – Electronova Store'}
        description={
          isEdit
            ? `Edita los detalles del producto "${form.title}".`
            : 'Rellena el formulario para crear un nuevo producto en la tienda.'
        }
        keywords="producto, crear, editar, formulario, ecommerce"
      />

      <Container style={{ maxWidth: '600px' }} className="py-4">
        <h2 className="mb-4">
          {isEdit ? 'Editar producto' : 'Crear nuevo producto'}
        </h2>

        <Form onSubmit={handleSubmit} noValidate aria-label="Formulario de producto">
          {/* TÍTULO */}
          <Form.Group controlId="title" className="mb-3">
            <Form.Label>Título</Form.Label>
            <Form.Control
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Ingresa el título"
              isInvalid={!!errors.title}
              disabled={loading}
            />
            <Form.Control.Feedback type="invalid">
              {errors.title}
            </Form.Control.Feedback>
          </Form.Group>

          {/* DESCRIPCIÓN */}
          <Form.Group controlId="description" className="mb-3">
            <Form.Label>Descripción</Form.Label>
            <Form.Control
              as="textarea"
              name="description"
              rows={3}
              value={form.description}
              onChange={handleChange}
              placeholder="Ingresa la descripción"
              isInvalid={!!errors.description}
              disabled={loading}
            />
            <Form.Control.Feedback type="invalid">
              {errors.description}
            </Form.Control.Feedback>
            <Form.Text className="text-muted">
              Mínimo 10 caracteres.
            </Form.Text>
          </Form.Group>

          {/* PRECIO */}
          <Form.Group controlId="price" className="mb-3">
            <Form.Label>Precio</Form.Label>
            <Form.Control
              type="number"
              name="price"
              step="0.01"
              value={form.price}
              onChange={handleChange}
              placeholder="0.00"
              isInvalid={!!errors.price}
              disabled={loading}
              min="0"
            />
            <Form.Control.Feedback type="invalid">
              {errors.price}
            </Form.Control.Feedback>
          </Form.Group>

          {/* URL DE IMAGEN */}
          <Form.Group controlId="imageUrl" className="mb-3">
            <Form.Label>URL de la imagen</Form.Label>
            <Form.Control
              type="url"
              name="imageUrl"
              value={form.imageUrl}
              onChange={handleChange}
              placeholder="https://ejemplo.com/mi-foto.jpg"
              isInvalid={!!errors.imageUrl}
              disabled={loading}
            />
            <Form.Control.Feedback type="invalid">
              {errors.imageUrl}
            </Form.Control.Feedback>
          </Form.Group>

          {/* Botones */}
          <div className="d-flex justify-content-between">
            <Button
              variant="secondary"
              onClick={() => navigate(-1)}
              aria-label="Cancelar y volver"
              disabled={loading}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              variant="primary"
              aria-label="Guardar formulario"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Spinner
                    as="span"
                    animation="border"
                    size="sm"
                    className="me-2"
                    aria-hidden="true"
                  />
                  Procesando…
                </>
              ) : (
                isEdit ? 'Guardar cambios' : 'Crear producto'
              )}
            </Button>
          </div>
        </Form>
      </Container>
    </>
  );
}
