import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import useForm from '../../hooks/useForm';

function FormTest({ onSubmit }) {
  const { values, errors, handleChange, handleSubmit } = useForm(
    { name: '' },
    onSubmit
  );
  return (
    <form onSubmit={handleSubmit} noValidate>
      <input
        name="name"
        value={values.name}
        onChange={handleChange}
        data-testid="input"
      />
      {errors.name && <span data-testid="error">{errors.name}</span>}
      <button type="submit">Submit</button>
    </form>
  );
}

test('useForm valida campos vacíos y llama onSubmit cuando hay valores', () => {
  const mockSubmit = jest.fn();
  const { getByTestId, getByText, queryByTestId } = render(
    <FormTest onSubmit={mockSubmit} />
  );

  // submit sin valor → error
  fireEvent.click(getByText('Submit'));
  expect(getByTestId('error').textContent).toBe('Este campo es obligatorio');
  expect(mockSubmit).not.toHaveBeenCalled();

  // completar campo y enviar
  fireEvent.change(getByTestId('input'), { target: { value: 'Test' } });
  fireEvent.click(getByText('Submit'));
  expect(queryByTestId('error')).toBeNull();
  expect(mockSubmit).toHaveBeenCalledWith({ name: 'Test' });
});
