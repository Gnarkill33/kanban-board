export interface IBoardsApiResponse {
  id: string
  title: string
  description: string
  userId: string
}

export interface ITasks {
  id: string
  title: string
  description: string
  status: string
  columnId: string
  subtasks: ISubtasks[]
}

export interface ISubtasks {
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
  tasks?: ITasks[]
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
