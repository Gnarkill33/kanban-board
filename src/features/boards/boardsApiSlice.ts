import { createApi } from '@reduxjs/toolkit/query/react'
import { BoardsApiResponse } from './Boards.types'
import { axiosBaseQuery } from '../../app/axiosBaseQuery'
import { BASE_URL } from '../../constants'

export const boardsApiSlice = createApi({
  baseQuery: axiosBaseQuery({ baseURL: BASE_URL, token: localStorage.getItem('token') || '' }),
  reducerPath: 'boardsApi',
  tagTypes: ['Boards'],
  endpoints: build => ({
    getBoards: build.query<BoardsApiResponse, void>({
      query: () => ({ url: 'boards/' }),
    }),
  }),
})

export const { useGetBoardsQuery } = boardsApiSlice
