import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import bcyrpt from 'bcryptjs'

export const getUsers = createAsyncThunk('user/get-all', async () => {
  const response = await fetch(
    import.meta.env.VITE_APP_SERVER_URL + 'api/users/get-all'
  )
  const data = await response.json()
  return data
})

export const addUser = createAsyncThunk(
  'user/add',
  async (newUser, { dispatch }) => {
    //! Hash the password
    const salt = await bcyrpt.genSalt(10)
    const hashedPassword = await bcyrpt.hash(newUser.password, salt)
    //! Hashlenmemiş parolayı hashli hale getirmek için
    const userWithHashedPassword = { ...newUser, password: hashedPassword }

    const response = await fetch(
      import.meta.env.VITE_APP_SERVER_URL + 'api/users/add',
      {
        method: 'POST',
        headers: {
          'Content-type': 'application/json; charset= UTF-8'
        },
        body: JSON.stringify(userWithHashedPassword)
      }
    )
    const data = await response.json()
    dispatch(getUsers())
    return data
  }
)

export const updateUser = createAsyncThunk(
  'user/update',
  async (updatedUser, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetch(
        import.meta.env.VITE_APP_SERVER_URL + 'api/users/update',
        {
          method: 'PUT',
          headers: { 'Content-type': 'application/json; charset= UTF-8' },
          body: JSON.stringify(updatedUser)
        }
      )
      if (!response.ok) {
        const errorData = await response.json()
        return rejectWithValue(errorData)
      }
      const data = await response.json()
      dispatch(getUsers())
      return data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const deleteUser = createAsyncThunk(
  'user/delete',
  async (_id, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetch(
        import.meta.env.VITE_APP_SERVER_URL + 'api/users/delete',
        {
          method: 'DELETE',
          headers: { 'Content-type': 'application/json; charset=UTF-8' },
          body: JSON.stringify({ _id })
        }
      )
      if (response.ok) {
        dispatch(getUsers())
        return _id
      } else {
        throw new Error('Dosya türü silinemedi.')
      }
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const userSlice = createSlice({
  name: 'user',
  initialState: {
    userItems: [],
    status: 'idle',
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getUsers.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(getUsers.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.userItems = action.payload
      })
      .addCase(getUsers.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(addUser.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(addUser.fulfilled, (state, action) => {
        state.status = 'succeeded'
        const index = state.userItems.findIndex(
          (userItem) => userItem._id === action.payload._id
        )
        if (index !== -1) {
          state.userItems[index] === action.payload
        }
      })
      .addCase(addUser.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(updateUser.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.status = 'succeeded'
        const index = state.userItems.findIndex(
          (userItem) => userItem._id === action.payload._id
        )
        if (index !== -1) {
          state.userItems[index] === action.payload
        }
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(deleteUser.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.userItems = state.userItems.filter(
          (userItem) => userItem._id !== action.payload._id
        )
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
      })
  }
})

export default userSlice.reducer
