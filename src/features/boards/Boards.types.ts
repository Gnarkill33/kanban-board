export interface ITask {
  _id: string;
  title: string;
  description: string;
  subtasks: string[]; 
  status: string;
  __v: number;
}

export interface IColumn {
  _id: string;
  name: string;
  tasks: ITask[];
  __v: number;
}

interface IData {
  _id: string;
  title: string;
  description: string;
  columns: IColumn[];
  __v: number;
}

export interface BoardsApiResponse {
  data: IData;
}
