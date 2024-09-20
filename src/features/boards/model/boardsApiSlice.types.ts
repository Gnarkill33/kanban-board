export interface BoardsApiResponse {
  id: string
  title: string
  description: string
  userId: string
}

export interface Column {
  id?: string
  title: string
  description: string
  boardId?: string
  tasks?: []
}

export interface BoardUpdateApiResponse {
  id?: string
  title: string
  description: string
  userId?: string
  columns?: Column[]
  boardShares?: []
}
