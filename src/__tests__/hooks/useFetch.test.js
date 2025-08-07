import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import useFetch from '../../hooks/useFetch';

function FetchTest({ url }) {
  const { data, loading, error } = useFetch(url, {}, []);
  return (
    <div>
      {loading && <span>Loading</span>}
      {error && <span>Error: {error}</span>}
      {data && <span>Data: {data.msg}</span>}
    </div>
  );
}

beforeEach(() => {
  global.fetch = jest.fn();
});

afterEach(() => {
  jest.resetAllMocks();
});

test('useFetch muestra datos al resolver fetch', async () => {
  fetch.mockResolvedValueOnce({
    ok: true,
    json: async () => ({ msg: 'Hola' }),
  });

  render(<FetchTest url="/test" />);
  expect(screen.getByText('Loading')).toBeInTheDocument();

  await waitFor(() => screen.getByText('Data: Hola'));
  expect(screen.queryByText('Loading')).toBeNull();
});

test('useFetch muestra error si fetch falla', async () => {
  fetch.mockResolvedValueOnce({ ok: false, status: 500 });

  render(<FetchTest url="/bad" />);
  await waitFor(() => screen.getByText(/Error:/));
  expect(screen.queryByText('Loading')).toBeNull();
});
