export interface ITask {
    id: string
    title: string
    description: string
    status: string
    columnId: string
  }

  export interface TasksApiResponse {
    data: ITask[]
  }
  