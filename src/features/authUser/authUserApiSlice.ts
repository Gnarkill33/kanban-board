import { createApi } from '@reduxjs/toolkit/query/react'
import { axiosBaseQuery } from '../../app/axiosBaseQuery'
import { AuthUserApiResponse, ILoginRequest } from './AuthUser.types'

export const authUserApiSlice = createApi({
  baseQuery: axiosBaseQuery({ baseURL: 'http://31.128.38.203/auth/login' }),
  reducerPath: 'authUserApi',
  tagTypes: ['AuthUser'],
  endpoints: build => ({
    authUser: build.mutation<AuthUserApiResponse, ILoginRequest>({
      query: loginData => ({ url: '', method: 'POST', data: loginData }),
    }),
  }),
})

export const { useAuthUserMutation } = authUserApiSlice
