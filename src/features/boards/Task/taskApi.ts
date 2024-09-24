import { createApi } from '@reduxjs/toolkit/query/react'

import { axiosBaseQuery } from '@app/axiosBaseQuery'

import { TasksApiResponse } from './Task.types'

export const taskApi = createApi({
  baseQuery: axiosBaseQuery({ endPointSuffix: `tasks` }),
  reducerPath: 'taskApi',
  tagTypes: ['Task'],
  endpoints: build => ({
    getITasks: build.query<TasksApiResponse, void>({
      query: columnId => ({ url: 'by-column/' + columnId }),
    }),
  }),
})

export const { useGetITasksQuery } = taskApi
