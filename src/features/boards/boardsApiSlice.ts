import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

import { BoardsApiResponse } from './Boards.types'

export const boardsApiSlice = createApi({
  baseQuery: fetchBaseQuery({ baseUrl: 'http://31.128.43.139/boards/' }),
  reducerPath: 'boardsApi',
  tagTypes: ['Boards'],
  endpoints: build => ({
    getBoards: build.query<BoardsApiResponse, void>({
      query: () => ({ url: 'get' }),
    }),
  }),
})

export const { useGetBoardsQuery } = boardsApiSlice
