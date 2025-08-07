import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Navbar from '../../components/Navbar';

test('Navbar muestra enlaces correctos', () => {
  render(
    <MemoryRouter>
      <Navbar />
    </MemoryRouter>
  );
  expect(screen.getByText('MiProyecto')).toBeInTheDocument();
  expect(screen.getByText('Home').closest('a')).toHaveAttribute('href', '/');
  expect(screen.getByText('Listado').closest('a')).toHaveAttribute('href', '/items');
  expect(screen.getByText('Crear ítem').closest('a')).toHaveAttribute('href', '/items/new');
});
