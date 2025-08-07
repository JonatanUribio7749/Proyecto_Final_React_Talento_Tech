// 📌 Sustituye TU_ID por tu ID real de MockAPI:
const BASE_PRODUCTS_API = 'https://68883cfaadf0e59551b94d32.mockapi.io/Products'

/**
 * GET /Products
 */
export async function fetchAllItems() {
  const res = await fetch(BASE_PRODUCTS_API)
  if (!res.ok) {
    throw new Error(`Error ${res.status} al cargar productos`)
  }
  return res.json()
}

/**
 * GET /Products/:id
 */
export async function fetchItemById(id) {
  const res = await fetch(`${BASE_PRODUCTS_API}/${id}`)
  if (!res.ok) {
    throw new Error(`Error ${res.status} al cargar producto ${id}`)
  }
  return res.json()
}

/**
 * POST /Products
 */
export async function createItem(item) {
  const res = await fetch(BASE_PRODUCTS_API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item),
  })
  if (!res.ok) {
    throw new Error(`Error ${res.status} al crear producto`)
  }
  return res.json()
}

/**
 * PUT /Products/:id
 */
export async function updateItem(id, item) {
  const res = await fetch(`${BASE_PRODUCTS_API}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item),
  })
  if (!res.ok) {
    throw new Error(`Error ${res.status} al actualizar producto ${id}`)
  }
  return res.json()
}

/**
 * DELETE /Products/:id
 */
export async function deleteItem(id) {
  const res = await fetch(`${BASE_PRODUCTS_API}/${id}`, {
    method: 'DELETE',
  })
  if (!res.ok) {
    throw new Error(`Error ${res.status} al eliminar producto ${id}`)
  }
  // MockAPI devuelve body vacío, así que devolvemos el id directamente
  return id
}
