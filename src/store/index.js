// src/store/index.js
import { configureStore } from '@reduxjs/toolkit'
import itemsReducer from './itemsSlice'
// --- Importa aquí tu reducer de órdenes:
import ordersReducer from './ordersSlice'

export const store = configureStore({
  reducer: {
    items: itemsReducer,
    // --- Regístralo en la key "orders":
    orders: ordersReducer,
  },
})
