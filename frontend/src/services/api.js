import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
});

// ── Items ──────────────────────────────────────
export const getItems       = (params) => API.get('/items', { params });
export const getItemById    = (id)     => API.get(`/items/${id}`);
export const getItemByRef   = (refId)  => API.get(`/items/ref/${refId}`);
export const createItem     = (data)   => API.post('/items', data);
export const updateItem     = (id, data) => API.put(`/items/${id}`, data);
export const patchItem      = (id, data) => API.patch(`/items/${id}`, data);
export const deleteItem     = (id)     => API.delete(`/items/${id}`);

// ── Claims ─────────────────────────────────────
export const createClaim        = (data)         => API.post('/claims', data);
export const getClaimsByItem    = (itemId)        => API.get(`/claims/item/${itemId}`);
export const updateClaimStatus  = (id, status)   => API.patch(`/claims/${id}`, { status });
export const deleteClaim        = (id)            => API.delete(`/claims/${id}`);

// ── Stats ──────────────────────────────────────
export const getStats = () => API.get('/stats');
