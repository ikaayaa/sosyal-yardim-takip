import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

export const getDefinedDonations = createAsyncThunk(
  'definedDonation/get-all',
  async () => {
    const response = await fetch(
      import.meta.env.VITE_APP_SERVER_URL + `api/defined-donations/get-all`
    )
    const data = await response.json()
    return data
  }
)

export const addDefinedDonation = createAsyncThunk(
  'defined-donations/add',
  async (newDefinedDonation, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetch(
        import.meta.env.VITE_APP_SERVER_URL + `api/defined-donations/add`,
        {
          method: 'POST',
          headers: { 'Content-type': 'application/json; charset=UTF-8' },
          body: JSON.stringify(newDefinedDonation)
        }
      )
      const data = await response.json()
      dispatch(getDefinedDonations())
      return data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const updatedDefinedDonation = createAsyncThunk(
  'defined-donations/update',
  async (updatedDefinedDonation, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetch(
        import.meta.env.VITE_APP_SERVER_URL + `api/defined-donations/update`,
        {
          method: 'PUT',
          headers: { 'Content-type': 'application/json; charset=UTF-8' },
          body: JSON.stringify(updatedDefinedDonation)
        }
      )
      if (!response.ok) {
        const errorData = await response.json()
        return rejectWithValue(errorData)
      }
      const data = await response.json()
      dispatch(getDefinedDonations())
      return data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)
const definedDonationSlice = createSlice({
  name: 'defineDonation',
  initialState: {
    definedDonationItems: [],
    status: 'idle',
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getDefinedDonations.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(getDefinedDonations.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.definedDonationItems = action.payload
      })
      .addCase(getDefinedDonations.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(addDefinedDonation.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(addDefinedDonation.fulfilled, (state, action) => {
        state.status = 'succeeded'
        const index = state.definedDonationItems.findIndex(
          (definedDonationItem) =>
            definedDonationItem._id === action.payload._id
        )
        if (index !== -1) {
          state.definedDonationItems[index] === action.payload
        }
      })
      .addCase(addDefinedDonation.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(updatedDefinedDonation.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(updatedDefinedDonation.fulfilled, (state, action) => {
        state.status = 'succeeded'
        const index = state.definedDonationItems.findIndex(
          (definedDonationItem) =>
            definedDonationItem._id === action.payload._id
        )
        if (index !== -1) {
          state.definedDonationItems[index] === action.payload
        }
      })
      .addCase(updatedDefinedDonation.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
  }
})

export default definedDonationSlice.reducer
