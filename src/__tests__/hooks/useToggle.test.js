import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import useToggle from '../../hooks/useToggle';

function ToggleTest() {
  const [on, toggle, setOn, setOff] = useToggle(false);
  return (
    <div>
      <span data-testid="state">{String(on)}</span>
      <button onClick={toggle}>toggle</button>
      <button onClick={setOn}>on</button>
      <button onClick={setOff}>off</button>
    </div>
  );
}

test('useToggle inicia en false y responde a toggle/on/off', () => {
  const { getByText, getByTestId } = render(<ToggleTest />);
  const state = getByTestId('state');
  expect(state.textContent).toBe('false');

  fireEvent.click(getByText('toggle'));
  expect(state.textContent).toBe('true');

  fireEvent.click(getByText('off'));
  expect(state.textContent).toBe('false');

  fireEvent.click(getByText('on'));
  expect(state.textContent).toBe('true');
});
