import { createApi } from '@reduxjs/toolkit/query/react'
import { BoardsApiResponse } from './Boards.types'
import { axiosBaseQuery } from '../../app/axiosBaseQuery'

export const boardsApiSlice = createApi({
  baseQuery: axiosBaseQuery({ endPointSuffix: `boards` }),
  reducerPath: 'boardsApi',
  tagTypes: ['Boards'],
  endpoints: build => ({
    getBoards: build.query<BoardsApiResponse, void>({
      query: () => ({ url: '' }),
    }),
  }),
})

export const { useGetBoardsQuery } = boardsApiSlice
