import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

export const getFileClasses = createAsyncThunk(
  'fileClass/get-all',
  async () => {
    const response = await fetch(
      import.meta.env.VITE_APP_SERVER_URL + 'api/file-classes/get-all'
    )
    const data = await response.json()
    return data
  }
)

export const addFileClass = createAsyncThunk(
  'fileClass/add',
  async (newFileClass, { dispatch }) => {
    const response = await fetch(
      import.meta.env.VITE_APP_SERVER_URL + 'api/file-classes/add',
      {
        method: 'POST',
        headers: {
          'Content-type': 'application/json; charset= UTF-8'
        },
        body: JSON.stringify(newFileClass)
      }
    )
    const data = await response.json()
    dispatch(getFileClasses())
    return data
  }
)

export const updateFileClass = createAsyncThunk(
  'fileClass/update',
  async (updatedFileClass, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetch(
        import.meta.env.VITE_APP_SERVER_URL + 'api/file-classes/update',
        {
          method: 'PUT',
          headers: { 'Content-type': 'application/json; charset= UTF-8' },
          body: JSON.stringify(updatedFileClass)
        }
      )
      if (!response.ok) {
        const errorData = await response.json()
        return rejectWithValue(errorData)
      }
      const data = await response.json()
      dispatch(getFileClasses())
      return data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const deleteFileClass = createAsyncThunk(
  'fileClass/delete',
  async (_id, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetch(
        import.meta.env.VITE_APP_SERVER_URL + 'api/file-classes/delete',
        {
          method: 'DELETE',
          headers: { 'Content-type': 'application/json; charset=UTF-8' },
          body: JSON.stringify({ _id })
        }
      )
      if (response.ok) {
        dispatch(getFileClasses())
        return _id
      } else {
        throw new Error('Dosya türü silinemedi.')
      }
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const fileClassSlice = createSlice({
  name: 'fileClass',
  initialState: {
    fileClassItems: [],
    status: 'idle',
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getFileClasses.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(getFileClasses.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.fileClassItems = action.payload
      })
      .addCase(getFileClasses.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(addFileClass.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(addFileClass.fulfilled, (state, action) => {
        state.status = 'succeeded'
        const index = state.fileClassItems.findIndex(
          (fileClassItem) => fileClassItem._id === action.payload._id
        )
        if (index !== -1) {
          state.fileClassItems[index] === action.payload
        }
      })
      .addCase(addFileClass.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(updateFileClass.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(updateFileClass.fulfilled, (state, action) => {
        state.status = 'succeeded'
        const index = state.fileClassItems.findIndex(
          (fileClassItem) => fileClassItem._id === action.payload._id
        )
        if (index !== -1) {
          state.fileClassItems[index] === action.payload
        }
      })
      .addCase(updateFileClass.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(deleteFileClass.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(deleteFileClass.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.fileClassItems = state.fileClassItems.filter(
          (fileClassItem) => fileClassItem._id !== action.payload._id
        )
      })
      .addCase(deleteFileClass.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
      })
  }
})

export default fileClassSlice.reducer
