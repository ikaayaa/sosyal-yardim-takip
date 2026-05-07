import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

export const getSavedForms = createAsyncThunk(
  'saved-forms/get-all',
  async () => {
    const response = await fetch(
      import.meta.env.VITE_APP_SERVER_URL + 'api/saved-forms/get-all'
    )
    const data = await response.json()
    return data
  }
)

export const getSavedFormsById = createAsyncThunk(
  'saved-forms/get-by-id',
  async (id, { thunkAPI }) => {
    try {
      const response = await fetch(
        import.meta.env.VITE_APP_SERVER_URL +
          `api/saved-forms/get-by-stakeholder-id/${id}`
      )
      const data = await response.json()
      return data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message)
    }
  }
)

export const addSavedForm = createAsyncThunk(
  'saved-forms/add',
  async (newSavedForm, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetch(
        import.meta.env.VITE_APP_SERVER_URL + 'api/saved-forms/add',
        {
          method: 'POST',
          headers: { 'Content-type': 'application/json; charset=UTF-8' },
          body: JSON.stringify(newSavedForm)
        }
      )
      const data = await response.json()
      dispatch(getSavedForms())
      return data
    } catch (error) {
      // Network or other errors
      return rejectWithValue(error.message)
    }
  }
)

export const updateSavedForm = createAsyncThunk(
  'saved-forms/update',
  async (updateSavedForm, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetch(
        import.meta.env.VITE_APP_SERVER_URL + 'api/saved-forms/update',
        {
          method: 'PUT',
          headers: { 'Content-type': 'application/json; charset=UTF-8' },
          body: JSON.stringify(updateSavedForm)
        }
      )
      if (!response.ok) {
        const errorData = await response.json()
        return rejectWithValue(errorData)
      }
      const data = await response.json()
      dispatch(getSavedForms())
      return data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const deleteSavedForm = createAsyncThunk(
  'saved-forms/delete',
  async (_id, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetch(
        import.meta.env.VITE_APP_SERVER_URL + 'api/saved-forms/delete',
        {
          method: 'DELETE',
          headers: { 'Content-type': 'application/json; charset=UTF-8' },
          body: JSON.stringify({ _id })
        }
      )
      if (response.ok) {
        dispatch(getSavedForms())
        return _id
      } else {
        throw new Error('Form Kayıt Türü silinemedi')
      }
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const savedFormSlice = createSlice({
  name: 'savedForm',
  initialState: {
    savedFormItems: [],
    status: 'idle',
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getSavedForms.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(getSavedForms.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.savedFormItems = action.payload
      })
      .addCase(getSavedForms.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(getSavedFormsById.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(getSavedFormsById.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.savedFormItems = action.payload
      })
      .addCase(getSavedFormsById.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(addSavedForm.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(addSavedForm.fulfilled, (state, action) => {
        state.status = 'succeeded'
        const index = state.savedFormItems.findIndex(
          (savedFormItem) => savedFormItem._id === action.payload._id
        )
        if (index !== -1) {
          state.savedFormItems[index] === action.payload
        }
      })
      .addCase(addSavedForm.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(updateSavedForm.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(updateSavedForm.fulfilled, (state, action) => {
        state.status = 'succeeded'
        const index = state.savedFormItems.findIndex(
          (savedFormItem) => savedFormItem._id === action.payload._id
        )
        if (index !== -1) {
          state.savedFormItems[index] === action.payload
        }
      })
      .addCase(updateSavedForm.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(deleteSavedForm.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(deleteSavedForm.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.savedFormItems = state.savedFormItems.filter(
          (savedFormItem) => savedFormItem._id !== action.payload._id
        )
      })
      .addCase(deleteSavedForm.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
      })
  }
})

export default savedFormSlice.reducer
