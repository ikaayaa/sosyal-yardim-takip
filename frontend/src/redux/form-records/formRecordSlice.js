import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

export const getFormRecords = createAsyncThunk(
  'formRecord/get-all',
  async () => {
    const response = await fetch(
      import.meta.env.VITE_APP_SERVER_URL + 'api/form-records/get-all'
    )
    const data = await response.json()
    return data
  }
)

export const getANullMasters = createAsyncThunk(
  'formRecordMaster/getANullMaster',
  async () => {
    const response = await fetch(
      import.meta.env.VITE_APP_SERVER_URL + 'api/form-records/get-null'
    )
    const data = await response.json()
    return data
  }
)

export const addFormRecord = createAsyncThunk(
  'formRecord/add',
  async (newFormRecord, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetch(
        import.meta.env.VITE_APP_SERVER_URL + 'api/form-records/add',
        {
          method: 'POST',
          headers: { 'Content-type': 'application/json; charset=UTF-8' },
          body: JSON.stringify(newFormRecord)
        }
      )
      const data = await response.json()
      dispatch(getFormRecords())
      return data
    } catch (error) {
      // Network or other errors
      return rejectWithValue(error.message)
    }
  }
)

export const updateFormRecord = createAsyncThunk(
  'formRecord/update',
  async (updatedFormRecord, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetch(
        import.meta.env.VITE_APP_SERVER_URL + 'api/form-records/update',
        {
          method: 'PUT',
          headers: { 'Content-type': 'application/json; charset=UTF-8' },
          body: JSON.stringify(updatedFormRecord)
        }
      )
      if (!response.ok) {
        const errorData = await response.json()
        return rejectWithValue(errorData)
      }
      const data = await response.json()
      dispatch(getFormRecords())
      return data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const deleteFormRecord = createAsyncThunk(
  'formRecord/delete',
  async (_id, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetch(
        import.meta.env.VITE_APP_SERVER_URL + 'api/form-records/delete',
        {
          method: 'DELETE',
          headers: { 'Content-type': 'application/json; charset=UTF-8' },
          body: JSON.stringify({ _id })
        }
      )
      if (response.ok) {
        dispatch(getFormRecords())
        return _id
      } else {
        throw new Error('Form Kayıt Türü silinemedi')
      }
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const formRecordSlice = createSlice({
  name: 'formRecord',
  initialState: {
    formRecordItems: [],
    status: 'idle',
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getFormRecords.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(getFormRecords.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.formRecordItems = action.payload
      })
      .addCase(getFormRecords.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(addFormRecord.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(addFormRecord.fulfilled, (state, action) => {
        state.status = 'succeeded'
        const index = state.formRecordItems.findIndex(
          (formRecordItem) => formRecordItem._id === action.payload._id
        )
        if (index !== -1) {
          state.formRecordItems[index] === action.payload
        }
      })
      .addCase(addFormRecord.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(updateFormRecord.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(updateFormRecord.fulfilled, (state, action) => {
        state.status = 'succeeded'
        const index = state.formRecordItems.findIndex(
          (formRecordItem) => formRecordItem._id === action.payload._id
        )
        if (index !== -1) {
          state.formRecordItems[index] === action.payload
        }
      })
      .addCase(updateFormRecord.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(deleteFormRecord.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(deleteFormRecord.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.formRecordItems = state.formRecordItems.filter(
          (formRecordItem) => formRecordItem._id !== action.payload._id
        )
      })
      .addCase(deleteFormRecord.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
      })
      .addCase(getANullMasters.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(getANullMasters.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.formRecordItems = state.formRecordItems.filter(
          (formRecordItem) => formRecordItem._id !== action.payload._id
        )
      })
      .addCase(getANullMasters.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
      })
  }
})

export default formRecordSlice.reducer
