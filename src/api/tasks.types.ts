export interface ITask {
  _id: string;
  title: string;
  description: string;
  subtasks: string[]; 
  status: string;
  __v: number;
}
