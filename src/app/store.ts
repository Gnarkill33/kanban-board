import type { Action, ThunkAction } from '@reduxjs/toolkit'
import { combineReducers, combineSlices, configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import { boardsApiSlice } from '../features/boards/boardsApiSlice'
import { authUserApiSlice } from '../features/authUser/authUserApiSlice'
import userReducer from './slice/authUser.slice'

// const rootReducer = combineSlices(boardsApiSlice, authUserApiSlice, userReducer)
const rootReducer = combineReducers({
  userAuth: userReducer,
  [boardsApiSlice.reducerPath]: boardsApiSlice.reducer,
  [authUserApiSlice.reducerPath]: authUserApiSlice.reducer,
})

export type RootState = ReturnType<typeof rootReducer>

export const makeStore = (preloadedState?: Partial<RootState>) => {
  const store = configureStore({
    reducer: rootReducer,
    middleware: getDefaultMiddleware => {
      return getDefaultMiddleware().concat([boardsApiSlice.middleware, authUserApiSlice.middleware])
    },
    preloadedState,
  })
  setupListeners(store.dispatch)
  return store
}

export const store = makeStore()

export type AppStore = typeof store
export type AppDispatch = AppStore['dispatch']
export type AppThunk<ThunkReturnType = void> = ThunkAction<ThunkReturnType, RootState, unknown, Action>
