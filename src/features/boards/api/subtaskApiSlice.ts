import { createApi } from '@reduxjs/toolkit/query/react'

import { axiosBaseQuery } from '@app/axiosBaseQuery'

// ПОКА НЕ ИСПОЛЬЗУЕТСЯ
export const subtaskApiSlice = createApi({
  baseQuery: axiosBaseQuery({ endPointSuffix: `subtasks` }),
  reducerPath: 'subtaskApi',
  tagTypes: ['Subtask'],
  endpoints: build => ({
    getSubtasks: build.query<SubtasksApiResponse, void>({
      query: taskId => ({ url: 'by-task/' + taskId }),
    }),
  }),
})

export const { useGetSubtasksQuery } = subtaskApiSlice
