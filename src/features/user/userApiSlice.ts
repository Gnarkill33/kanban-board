import { createApi } from '@reduxjs/toolkit/query/react'
import { axiosBaseQuery } from '../../app/axiosBaseQuery'
import { BASE_URL } from '../../constants'
import { UserApiResponse, ILoginRequest } from './User.types'

export const authUserApiSlice = createApi({
  baseQuery: axiosBaseQuery({ baseURL: BASE_URL, token: localStorage.getItem('token') || '' }),
  reducerPath: 'authUserApi',
  tagTypes: ['AuthUser'],
  endpoints: build => ({
    loginUser: build.mutation<UserApiResponse, ILoginRequest>({
      query: loginData => ({ url: 'auth/login', method: 'POST', data: loginData }),
    }),
    getUser: build.query<UserApiResponse, void>({
      query: () => ({ url: 'auth/profile', method: 'GET' }),
    }),
  }),
})

export const { useLoginUserMutation, useLazyGetUserQuery } = authUserApiSlice
