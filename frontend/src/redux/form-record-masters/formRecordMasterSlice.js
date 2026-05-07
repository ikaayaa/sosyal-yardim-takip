import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

export const getFormRecordMasters = createAsyncThunk(
  'formRecordMaster/get-all',
  async () => {
    const response = await fetch(
      import.meta.env.VITE_APP_SERVER_URL + 'api/form-record-masters/get-all'
    )
    const data = await response.json()
    return data
  }
)

export const addFormRecordMaster = createAsyncThunk(
  'formRecordMaster/add',
  async (newFormRecordMaster, { dispatch }) => {
    const response = await fetch(
      import.meta.env.VITE_APP_SERVER_URL + 'api/form-record-masters/add',
      {
        method: 'POST',
        headers: { 'Content-type': 'application/json; charset= UTF-8' },
        body: JSON.stringify(newFormRecordMaster)
      }
    )
    const data = await response.json()
    dispatch(getFormRecordMasters())
    return data
  }
)

export const updateFormRecordMaster = createAsyncThunk(
  'formRecordMaster/update',
  async (updateFormRecordMaster, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetch(
        import.meta.env.VITE_APP_SERVER_URL + 'api/form-record-masters/update',
        {
          method: 'PUT',
          headers: { 'Content-type': 'application/json; charset=UTF-8' },
          body: JSON.stringify(updateFormRecordMaster)
        }
      )
      if (!response.ok) {
        const errorData = await response.json()
        return rejectWithValue(errorData)
      }
      const data = await response.json()
      dispatch(getFormRecordMasters())
      return data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const deleteFormRecordMaster = createAsyncThunk(
  'formRecordMaster/delete',
  async (_id, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetch(
        import.meta.env.VITE_APP_SERVER_URL + 'api/form-record-masters/delete',
        {
          method: 'DELETE',
          headers: { 'Content-type': 'application/json; charset=UTF-8' },
          body: JSON.stringify({ _id })
        }
      )
      if (response.ok) {
        dispatch(getFormRecordMasters())
        return _id
      } else {
        throw new Error('Form Kayıt Türü silinemedi')
      }
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const formRecordMasterSlice = createSlice({
  name: 'formRecordMaster',
  initialState: {
    formRecordMasterItems: [],
    status: 'idle',
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getFormRecordMasters.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(getFormRecordMasters.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.formRecordMasterItems = action.payload
      })
      .addCase(getFormRecordMasters.rejected, (state, action) => {
        state.status = 'failed'
        state.error = `${action.error.message}: Veri Çekme İşlemi Yapılamadı.`
      })
      .addCase(addFormRecordMaster.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(addFormRecordMaster.fulfilled, (state, action) => {
        state.status = 'succeeded'
        const index = state.formRecordMasterItems.findIndex(
          (formRecordMasterItem) =>
            formRecordMasterItem._id === action.payload._id
        )
        if (index !== -1) {
          state.formRecordMasterItems[index] === action.payload
        }
      })
      .addCase(addFormRecordMaster.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(updateFormRecordMaster.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(updateFormRecordMaster.fulfilled, (state, action) => {
        state.status = 'succeeded'
        const index = state.formRecordMasterItems.findIndex(
          (formRecordMasterItem) =>
            formRecordMasterItem._id === action.payload._id
        )
        if (index !== -1) {
          state.formRecordMasterItems[index] === action.payload
        }
      })
      .addCase(updateFormRecordMaster.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(deleteFormRecordMaster.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(deleteFormRecordMaster.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.formRecordMasterItems = state.formRecordMasterItems.filter(
          (formRecordMasterItem) =>
            formRecordMasterItem._id !== action.payload._id
        )
      })
      .addCase(deleteFormRecordMaster.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
      })
  }
})

export default formRecordMasterSlice.reducer
