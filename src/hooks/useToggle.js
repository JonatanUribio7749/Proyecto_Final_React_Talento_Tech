import { useState, useCallback } from 'react';

/**
 * useToggle
 * @param {boolean} initial  Estado inicial (true/false)
 * @returns [state, toggle, setOn, setOff]
 */
export default function useToggle(initial = false) {
  const [state, setState] = useState(initial);

  const toggle = useCallback(() => setState((prev) => !prev), []);
  const setOn = useCallback(() => setState(true), []);
  const setOff = useCallback(() => setState(false), []);

  return [state, toggle, setOn, setOff];
}
