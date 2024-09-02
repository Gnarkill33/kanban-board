import { createSlice } from '@reduxjs/toolkit'

export interface AuthState {
  user: { id: string; username: string; email: string }
}

const initialState: AuthState = {
  user: {
    id: '',
    username: '',
    email: '',
  },
}

const authUserSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    addAuthUser(state, action) {
      state.user = action.payload
    },
  },
})

export const { addAuthUser } = authUserSlice.actions
export default authUserSlice.reducer
