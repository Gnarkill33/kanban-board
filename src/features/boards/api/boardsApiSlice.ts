import { createApi } from '@reduxjs/toolkit/query/react'

import { axiosBaseQuery } from '@app/axiosBaseQuery'
import { IBoardsApiResponse, IBoardUpdateApiResponse } from '@features/boards/model/boardsApiSlice.types'

export const boardsApiSlice = createApi({
  baseQuery: axiosBaseQuery({ endPointSuffix: `boards` }),
  reducerPath: 'boardsApi',
  tagTypes: ['Boards'],
  endpoints: build => ({
    getBoards: build.query<IBoardsApiResponse[], void>({
      query: () => ({ url: '' }),
    }),
    updateBoard: build.mutation<IBoardUpdateApiResponse, IBoardUpdateApiResponse>({
      query: updateData => ({ url: `update-with-columns/${updateData.id}`, method: 'PATCH', data: updateData }),
    }),
  }),
})

export const { useGetBoardsQuery, useUpdateBoardMutation } = boardsApiSlice
