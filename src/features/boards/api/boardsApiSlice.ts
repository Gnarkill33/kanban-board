import { createApi } from '@reduxjs/toolkit/query/react'
import { axiosBaseQuery } from '@app/axiosBaseQuery'
import { BoardsApiResponse, BoardUpdateApiResponse } from '@features/boards/model/boardsApiSlice.types'

export const boardsApiSlice = createApi({
  baseQuery: axiosBaseQuery({ endPointSuffix: `boards` }),
  reducerPath: 'boardsApi',
  tagTypes: ['Boards'],
  endpoints: build => ({
    getBoards: build.query<BoardsApiResponse[], void>({
      query: () => ({ url: '' }),
    }),
    updateBoard: build.mutation<BoardUpdateApiResponse, BoardUpdateApiResponse>({
      query: updateData => ({ url: `update-with-columns/${updateData.id}`, method: 'PATCH', data: updateData }),
    }),
  }),
})

export const { useGetBoardsQuery, useUpdateBoardMutation } = boardsApiSlice
