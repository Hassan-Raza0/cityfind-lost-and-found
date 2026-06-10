import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as api from '../services/api';

// ── Thunks ─────────────────────────────────────
export const fetchItems = createAsyncThunk('items/fetchAll', async (params, { rejectWithValue }) => {
  try   { return (await api.getItems(params)).data; }
  catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to fetch items'); }
});

export const fetchItemById = createAsyncThunk('items/fetchOne', async (id, { rejectWithValue }) => {
  try   { return (await api.getItemById(id)).data.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message || 'Item not found'); }
});

export const addItem = createAsyncThunk('items/create', async (data, { rejectWithValue }) => {
  try   { return (await api.createItem(data)).data; }
  catch (err) { return rejectWithValue(err.response?.data || { message: 'Failed to create item' }); }
});

export const editItem = createAsyncThunk('items/update', async ({ id, data }, { rejectWithValue }) => {
  try   { return (await api.updateItem(id, data)).data; }
  catch (err) { return rejectWithValue(err.response?.data || { message: 'Failed to update item' }); }
});

export const removeItem = createAsyncThunk('items/delete', async (id, { rejectWithValue }) => {
  try   { await api.deleteItem(id); return id; }
  catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to delete item'); }
});

export const markResolved = createAsyncThunk('items/resolve', async (id, { rejectWithValue }) => {
  try   { return (await api.patchItem(id, { status: 'resolved' })).data.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to update status'); }
});

// ── Slice ──────────────────────────────────────
const itemsSlice = createSlice({
  name: 'items',
  initialState: {
    items: [], currentItem: null,
    loading: false, error: null,
    total: 0, totalPages: 1, currentPage: 1,
    filters: { type:'', category:'', city:'', search:'', status:'active' },
  },
  reducers: {
    setFilters:       (state, action) => { state.filters = { ...state.filters, ...action.payload }; },
    clearCurrentItem: (state)         => { state.currentItem = null; },
    clearError:       (state)         => { state.error = null; },
  },
  extraReducers: (builder) => {
    const pending  = (state)         => { state.loading = true;  state.error = null; };
    const rejected = (state, action) => { state.loading = false; state.error = action.payload; };

    builder
      .addCase(fetchItems.pending,  pending)
      .addCase(fetchItems.fulfilled, (state, action) => {
        state.loading = false;
        state.items       = action.payload.data        || [];
        state.total       = action.payload.total       || 0;
        state.totalPages  = action.payload.totalPages  || 1;
        state.currentPage = action.payload.currentPage || 1;
      })
      .addCase(fetchItems.rejected, rejected)

      .addCase(fetchItemById.pending,   pending)
      .addCase(fetchItemById.fulfilled, (state, action) => { state.loading = false; state.currentItem = action.payload; })
      .addCase(fetchItemById.rejected,  rejected)

      .addCase(addItem.pending,   pending)
      .addCase(addItem.fulfilled, (state) => { state.loading = false; })
      .addCase(addItem.rejected,  (state, action) => { state.loading = false; state.error = action.payload?.message; })

      .addCase(editItem.pending,   pending)
      .addCase(editItem.fulfilled, (state, action) => {
        state.loading = false;
        const updated = action.payload.data;
        if (updated) {
          const idx = state.items.findIndex(i => i._id === updated._id);
          if (idx !== -1) state.items[idx] = updated;
          if (state.currentItem?._id === updated._id) state.currentItem = updated;
        }
      })
      .addCase(editItem.rejected,  (state, action) => { state.loading = false; state.error = action.payload?.message; })

      .addCase(removeItem.fulfilled, (state, action) => {
        state.items = state.items.filter(i => i._id !== action.payload);
        if (state.total > 0) state.total -= 1;
      })

      .addCase(markResolved.fulfilled, (state, action) => {
        const updated = action.payload;
        if (updated) {
          const idx = state.items.findIndex(i => i._id === updated._id);
          if (idx !== -1) state.items[idx] = updated;
          if (state.currentItem?._id === updated._id) state.currentItem = updated;
        }
      });
  },
});

export const { setFilters, clearCurrentItem, clearError } = itemsSlice.actions;
export default itemsSlice.reducer;
