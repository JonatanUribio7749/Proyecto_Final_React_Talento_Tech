import { useState, useEffect } from 'react';

/**
 * useFetch
 * @param {string} url       URL a la que hacer fetch
 * @param {object} options   Opciones de fetch (headers, method, body, etc.)
 * @param {array}  deps      Dependencias para re-ejecutar el fetch
 */
export default function useFetch(url, options = {}, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);

    fetch(url, options)
      .then((res) => {
        if (!res.ok) throw new Error(`Error ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (isMounted) setData(json);
      })
      .catch((err) => {
        if (isMounted) setError(err.message);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  // incluimos url, options serializado y deps en el array
  }, [url, JSON.stringify(options), ...deps]);

  return { data, loading, error };
}
