import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

export const getRoles = createAsyncThunk('role/get-all', async () => {
  const response = await fetch(
    import.meta.env.VITE_APP_SERVER_URL + 'api/roles/get-all'
  )
  const data = await response.json()
  return data
})

export const addRole = createAsyncThunk(
  'role/add',
  async (newRole, { dispatch }) => {
    const response = await fetch(
      import.meta.env.VITE_APP_SERVER_URL + 'api/roles/add',
      {
        method: 'POST',
        headers: {
          'Content-type': 'application/json; charset= UTF-8'
        },
        body: JSON.stringify(newRole)
      }
    )
    const data = await response.json()
    dispatch(getRoles())
    return data
  }
)

export const updateRole = createAsyncThunk(
  'role/update',
  async (updatedRole, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetch(
        import.meta.env.VITE_APP_SERVER_URL + 'api/roles/update',
        {
          method: 'PUT',
          headers: { 'Content-type': 'application/json; charset= UTF-8' },
          body: JSON.stringify(updatedRole)
        }
      )
      if (!response.ok) {
        const errorData = await response.json()
        return rejectWithValue(errorData)
      }
      const data = await response.json()
      dispatch(getRoles())
      return data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const deleteRole = createAsyncThunk(
  'role/delete',
  async (_id, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetch(
        import.meta.env.VITE_APP_SERVER_URL + 'api/roles/delete',
        {
          method: 'DELETE',
          headers: { 'Content-type': 'application/json; charset=UTF-8' },
          body: JSON.stringify({ _id })
        }
      )
      if (response.ok) {
        dispatch(getRoles())
        return _id
      } else {
        throw new Error('Kullanıcı rolü silinemedi.')
      }
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const roleSlice = createSlice({
  name: 'role',
  initialState: {
    roleItems: [],
    status: 'idle',
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getRoles.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(getRoles.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.roleItems = action.payload
      })
      .addCase(getRoles.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(addRole.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(addRole.fulfilled, (state, action) => {
        state.status = 'succeeded'
        const index = state.roleItems.findIndex(
          (roleItem) => roleItem._id === action.payload._id
        )
        if (index !== -1) {
          state.roleItems[index] === action.payload
        }
      })
      .addCase(addRole.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(updateRole.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(updateRole.fulfilled, (state, action) => {
        state.status = 'succeeded'
        const index = state.roleItems.findIndex(
          (roleItem) => roleItem._id === action.payload._id
        )
        if (index !== -1) {
          state.roleItems[index] === action.payload
        }
      })
      .addCase(updateRole.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(deleteRole.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(deleteRole.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.roleItems = state.roleItems.filter(
          (roleItem) => roleItem._id !== action.payload._id
        )
      })
      .addCase(deleteRole.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
      })
  }
})

export default roleSlice.reducer
