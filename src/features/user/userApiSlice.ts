import { createApi } from '@reduxjs/toolkit/query/react'
import { axiosBaseQuery } from '../../app/axiosBaseQuery'
import { BASEURL } from '../../constants/constants'
import { UserApiResponse, ILoginRequest } from './User.types'

export const authUserApiSlice = createApi({
  baseQuery: axiosBaseQuery({ baseURL: BASEURL, token: localStorage.getItem('token') || 'no_token' }),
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
