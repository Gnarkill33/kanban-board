import { createApi } from '@reduxjs/toolkit/query/react'

import { axiosBaseQuery } from '@app/axiosBaseQuery'
import { IBoardsApiResponse } from '@features/boards/model/boardsApiSlice.types'

export const boardsApiSlice = createApi({
  baseQuery: axiosBaseQuery({ endPointSuffix: `boards` }),
  reducerPath: 'boardsApi',
  tagTypes: ['Boards'],
  endpoints: build => ({
    getBoards: build.query<IBoardsApiResponse[], void>({
      query: () => ({ url: '' }),
    }),
    getBoardById: build.mutation<IBoardsApiResponse, string>({
      query: id => ({ url: `${id}` }),
    }),
    updateBoard: build.mutation<IBoardsApiResponse, IBoardsApiResponse>({
      query: updateData => ({ url: `update-with-columns/${updateData.id}`, method: 'PATCH', data: updateData }),
    }),
  }),
})

export const { useGetBoardsQuery, useGetBoardByIdMutation, useUpdateBoardMutation } = boardsApiSlice
