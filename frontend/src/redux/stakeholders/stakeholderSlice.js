import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { message } from 'antd'

export const getStakeholders = createAsyncThunk(
  'stakeholder/get-all',
  async () => {
    const response = await fetch(
      import.meta.env.VITE_APP_SERVER_URL + 'api/stakeholders/get-all'
    )
    const data = await response.json()
    return data
  }
)

export const getStakeholderById = createAsyncThunk(
  'stakeholder/info',
  async (id, thunkAPI) => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_APP_SERVER_URL}api/stakeholders/${id}`
        // import.meta.env.VITE_APP_SERVER_URL + `api/stakeholders/${_id}`
      )
      if (!response.ok) {
        const error = await response.json()
        return thunkAPI.rejectWithValue(error)
      }
      const data = await response.json()
      return data
    } catch (error) {
      console.log('Error fetching stakeholder by id', error)
      message.error('Birşeyler ters gitti.')
      return thunkAPI.rejectWithValue(error)
    }
  }
)

export const addStakeholder = createAsyncThunk(
  'stakeholder/add',
  async (newStakeholder, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetch(
        import.meta.env.VITE_APP_SERVER_URL + 'api/stakeholders/add',
        {
          method: 'POST',
          headers: { 'Content-type': 'application/json; charset=UTF-8' },
          body: JSON.stringify(newStakeholder)
        }
      )
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Something went wrong')
      }
      const data = await response.json()
      await dispatch(getStakeholders())
      return data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const addStakeholder2 = createAsyncThunk(
  'stakeholder/add',
  async (newStakeholder, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetch(
        import.meta.env.VITE_APP_SERVER_URL + 'api/stakeholders/add',
        {
          method: 'POST',
          headers: { 'Content-type': 'application/json; charset= UTF-8' },
          body: JSON.stringify(newStakeholder)
        }
      )
      console.log(newStakeholder)
      console.log(response)
      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.error || 'Kişi mevcut. Kayıt oluşturulamadı.')
      }
      await dispatch(getStakeholders())
      return data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const updateStakeholder = createAsyncThunk(
  'stakeholder/update',
  async (updateStakeholder, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetch(
        import.meta.env.VITE_APP_SERVER_URL + 'api/stakeholders/update',
        {
          method: 'PUT',
          headers: { 'Content-type': 'application/json; charset=UTF-8' },
          body: JSON.stringify(updateStakeholder)
        }
      )
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Bir hata oluştu.')
      }
      const data = await response.json()
      await dispatch(getStakeholders())
      return data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const deleteStakeholder = createAsyncThunk(
  'stakeholder/delete',
  async (_id, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetch(
        import.meta.env.VITE_APP_SERVER_URL + 'api/stakeholders/delete',
        {
          method: 'DELETE',
          headers: { 'Content-type': 'application/json; charset=UTF-8' },
          body: JSON.stringify({ _id })
        }
      )
      if (response.ok) {
        dispatch(getStakeholders())
        return _id
      } else {
        throw new Error('Paydaş silinemedi')
      }
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const stakeholderSlice = createSlice({
  name: 'stakeholder',
  initialState: {
    stakeholderItems: [],
    status: 'idle',
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getStakeholders.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(getStakeholders.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.stakeholderItems = action.payload
      })
      .addCase(getStakeholders.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(getStakeholderById.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(getStakeholderById.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.stakeholderItems = action.payload
      })
      .addCase(getStakeholderById.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(addStakeholder.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(addStakeholder.fulfilled, (state, action) => {
        state.status = 'succeeded'
        const index = state.stakeholderItems.findIndex(
          (stakeholderItem) => stakeholderItem._id === action.payload._id
        )
        if (index !== -1) {
          state.stakeholderItems[index] = action.payload
        } else {
          state.stakeholderItems.push(action.payload)
        }
      })
      .addCase(addStakeholder.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(updateStakeholder.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(updateStakeholder.fulfilled, (state, action) => {
        state.status = 'succeeded'
        const index = state.stakeholderItems.findIndex(
          (stakeholderItem) => stakeholderItem._id === action.payload._id
        )
        if (index !== -1) {
          state.stakeholderItems[index] = action.payload
        }
      })
      .addCase(updateStakeholder.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(deleteStakeholder.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(deleteStakeholder.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.stakeholderItems = state.stakeholderItems.filter(
          (stakeholderItem) => stakeholderItem._id !== action.payload
        )
      })
      .addCase(deleteStakeholder.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
  }
})

export default stakeholderSlice.reducer
