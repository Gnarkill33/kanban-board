import { createApi } from '@reduxjs/toolkit/query/react'
import { BoardsApiResponse } from './Boards.types'
import { axiosBaseQuery } from '../../app/axiosBaseQuery'
import { BASEURL } from '../../constants/constants'

export const boardsApiSlice = createApi({
  baseQuery: axiosBaseQuery({ baseURL: BASEURL, token: localStorage.getItem('token') || 'no_token' }),
  reducerPath: 'boardsApi',
  tagTypes: ['Boards'],
  endpoints: build => ({
    getBoards: build.query<BoardsApiResponse, void>({
      query: () => ({ url: '' }),
    }),
  }),
})

export const { useGetBoardsQuery } = boardsApiSlice
