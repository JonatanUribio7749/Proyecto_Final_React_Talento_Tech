import React from 'react';
import { render, screen } from '@testing-library/react';
import Footer from '../../components/Footer';

test('Footer muestra año actual y enlace al repositorio', () => {
  render(<Footer />);
  const year = new Date().getFullYear();
  expect(screen.getByText(`© ${year} —`)).toBeInTheDocument();
  const link = screen.getByRole('link', { name: /Repositorio/i });
  expect(link).toHaveAttribute(
    'href',
    'https://github.com/JonatanUribio7749/Proyecto_React-Talento-Tech'
  );
});
