import { useState } from 'react';

/**
 * useForm
 * @param {object} initialValues  Estado inicial de los campos { campo1: '', campo2: '' }
 * @param {Function} onSubmit     Función a ejecutar cuando submit es válido
 */
export default function useForm(initialValues, onSubmit) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validación básica: campos requeridos
    const validationErrors = {};
    Object.keys(initialValues).forEach((key) => {
      if (!values[key] && values[key] !== 0) {
        validationErrors[key] = 'Este campo es obligatorio';
      }
    });
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      await onSubmit(values);
    }
  };

  return {
    values,
    errors,
    handleChange,
    handleSubmit,
    setValues,   // útil para precargar datos en edición
    setErrors,
  };
}
