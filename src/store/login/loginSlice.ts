import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface loginState {
    loginState: string
    user: string | null
    hasError: string | null
}

const initialState: loginState = {
    loginState: 'no-authenticated',
    user: null,
    hasError: null
}

export const loginSlice = createSlice({
  name: 'login',
  initialState,
  reducers: {

//nameReducer: (state, action: PayloadAction<number>) => {

    isStartLogin: (state) => {
      // Redux Toolkit allows us to write 'mutating' logic in reducers. It
      // doesn't actually mutate the state because it uses the Immer library,
      // which detects changes to a 'draft state' and produces a brand new
      // immutable state based off those changes
      state.loginState = 'checking-credentials'
    },



    getUserByLogin: (state, action: PayloadAction<{user: string, hasError: string | null}>) => {
        state.loginState = 'authenticated',
        state.user = action.payload.user,
        state.hasError = action.payload.hasError
    }, 

    logOut: (state, action: PayloadAction<{hasError: string | null}>) => {
      state.loginState = 'no-authenticated', 
      state.user = null, 
      state.hasError = action.payload.hasError
    }
  },
})

// Action creators are generated for each case reducer function
export const { isStartLogin, getUserByLogin, logOut } = loginSlice.actions