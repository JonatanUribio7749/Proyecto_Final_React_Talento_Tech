// src/store/itemsSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  fetchAllItems,
  fetchItemById,
  createItem,
  updateItem,
  deleteItem,
} from '../services/api';

export const getItems = createAsyncThunk('items/getItems', async () => {
  return await fetchAllItems();
});
export const getItem = createAsyncThunk('items/getItem', async (id) => {
  return await fetchItemById(id);
});
export const addItem = createAsyncThunk('items/addItem', async (item) => {
  return await createItem(item);
});
export const editItem = createAsyncThunk(
  'items/editItem',
  async ({ id, item }) => {
    return await updateItem(id, item);
  }
);
export const removeItem = createAsyncThunk('items/removeItem', async (id) => {
  return await deleteItem(id);
});

const itemsSlice = createSlice({
  name: 'items',
  initialState: {
    items: [],
    currentItem: null,
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Limpia errores y marca loading
      .addCase(getItems.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(getItem.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(addItem.pending, (state) => {
        state.error = null;
      })
      .addCase(editItem.pending, (state) => {
        state.error = null;
      })
      .addCase(removeItem.pending, (state) => {
        state.error = null;
      })

      // GET ALL
      .addCase(getItems.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(getItems.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })

      // GET ONE
      .addCase(getItem.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.currentItem = action.payload;
      })
      .addCase(getItem.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })

      // CREATE
      .addCase(addItem.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(addItem.rejected, (state, action) => {
        state.error = action.error.message;
      })

      // UPDATE
      .addCase(editItem.fulfilled, (state, action) => {
        const idx = state.items.findIndex((i) => i.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(editItem.rejected, (state, action) => {
        state.error = action.error.message;
      })

      // DELETE
      .addCase(removeItem.fulfilled, (state, action) => {
        // action.payload es ahora el id
        state.items = state.items.filter((i) => i.id !== action.payload);
      })
      .addCase(removeItem.rejected, (state, action) => {
        state.error = action.error.message;
      });
  },
});

export default itemsSlice.reducer;
