import { createApi } from '@reduxjs/toolkit/query/react'
import { axiosBaseQuery } from '../../app/axiosBaseQuery'
import { BASE_URL } from '../../constants'
import { UserApiResponse, ILoginRequest } from './User.types'

export const authUserApiSlice = createApi({
  baseQuery: axiosBaseQuery({ baseURL: BASE_URL }),
  reducerPath: 'authUserApi',
  tagTypes: ['AuthUser'],
  endpoints: build => ({
    loginUser: build.mutation<UserApiResponse, ILoginRequest>({
      query: loginData => ({ url: 'auth/login', method: 'POST', data: loginData }),
    }),
    getUser: build.query<UserApiResponse, void>({
      query: () => ({ url: 'auth/profile', method: 'GET' }),
    }),
    registerUser: build.mutation<UserApiResponse, ILoginRequest>({
      query: authData => ({ url: 'auth/register', method: 'POST', data: authData }),
    }),
  }),
})

export const { useLoginUserMutation, useLazyGetUserQuery, useRegisterUserMutation } = authUserApiSlice
