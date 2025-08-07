import styled from 'styled-components';

const Bar = styled.footer`
  background: #f8f9fa;
  padding: 1rem 0;
  text-align: center;
  font-size: 0.9rem;
  color: #6c757d;
`;

export default function Footer() {
  return (
    <Bar>
      © {new Date().getFullYear()} —{' '}
      <a href="https://github.com/JonatanUribio7749/Proyecto_React-Talento-Tech" target="_blank" rel="noopener noreferrer">
        Repositorio
      </a>
    </Bar>
  );
}
