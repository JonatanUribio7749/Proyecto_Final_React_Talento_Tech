// src/components/Head.jsx
import React from 'react';
import { Helmet } from 'react-helmet';

export function Head({ title, description, keywords }) {
  return (
    <Helmet>
      <title>{title}</title>
      {description && <meta name="description" content={description} />}
      {keywords && <meta name="keywords" content={keywords} />}
      {/* Ejemplo de etiqueta para accesibilidad */}
      <meta charSet="utf-8" />
      <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
    </Helmet>
  );
}

