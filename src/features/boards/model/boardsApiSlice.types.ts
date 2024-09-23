export interface IBoardsApiResponse {
  id: string
  title: string
  description: string
  userId: string
}

export interface ITask {
  id: string
  title: string
  description: string
  status: string
  columnId: string
  subtasks: ISubtask[]
}

export interface ISubtask {
  taskId: string
  title: string
  description: string
  status: string
}

export interface IColumn {
  id?: string
  title: string
  description: string
  boardId?: string
  tasks?: ITask[]
}

export interface IBoardShares {
  userId: string
}

export interface IBoardUpdateApiResponse {
  id: string
  title: string
  description: string
  userId: string
  columns?: IColumn[]
  boardShares?: IBoardShares[]
}
