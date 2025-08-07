// src/store/ordersSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Endpoint de MockAPI para órdenes
const ORDERS_API = 'https://68883cfaadf0e59551b94d32.mockapi.io/Orders';

// Thunk para crear una orden con items, total y date
export const createOrder = createAsyncThunk(
  'orders/create',
  async ({ items, total, orderDate }, thunkAPI) => {
    const orderPayload = { items, total, orderDate, status: 'Pending' };
    const resp = await fetch(ORDERS_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderPayload)
    });
    if (!resp.ok) {
      throw new Error(`Error ${resp.status} al crear la orden`);
    }
    return await resp.json();
  }
);

// Thunk para cargar órdenes
export const fetchOrders = createAsyncThunk(
  'orders/fetch',
  async (_, thunkAPI) => {
    const resp = await fetch(ORDERS_API);
    if (!resp.ok) {
      throw new Error(`Error ${resp.status} al cargar órdenes`);
    }
    return await resp.json();
  }
);

// Thunk para actualizar estado de la orden
export const updateOrder = createAsyncThunk(
  'orders/update',
  async ({ id, status }, thunkAPI) => {
    const resp = await fetch(`${ORDERS_API}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    if (!resp.ok) {
      throw new Error(`Error ${resp.status} al actualizar orden ${id}`);
    }
    return await resp.json();
  }
);

// Slice de órdenes
const ordersSlice = createSlice({
  name: 'orders',
  initialState: {
    list: [],
    status: 'idle',
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.list = action.payload;
        state.status = 'succeeded';
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(createOrder.pending, (state) => { state.status = 'loading'; })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.list.push(action.payload);
        state.status = 'succeeded';
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(updateOrder.fulfilled, (state, action) => {
        const idx = state.list.findIndex(o => o.id === action.payload.id);
        if (idx >= 0) state.list[idx] = action.payload;
      });
  }
});

export default ordersSlice.reducer;
