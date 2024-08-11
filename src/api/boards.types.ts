import { ITask } from "./tasks.types";

export interface IColumn {
  _id: string;
  name: string;
  tasks: ITask[];
  __v: number

}

interface IData {
  _id: string;
  title: string;
  description: string;
  columns: IColumn[];
  __v: number;
}

export interface IGetBoardsResponse {
  data: IData;
}

