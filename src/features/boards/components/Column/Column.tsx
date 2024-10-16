import { ColumnWrapper, ColumnTitle, Dot, TitleWrapper } from './Column.styles'

import Task from '../Task/Task'
import { IBoardsApiResponse, ITask } from '../../api/boardsApiSlice.types'

interface IColumnProps {
  title: string
  boardData: IBoardsApiResponse
  tasks?: ITask[]
}

const Column = ({ title, tasks, boardData }: IColumnProps) => {
  return (
    <ColumnWrapper>
      <TitleWrapper>
        <Dot />
        <ColumnTitle>
          {title} ({tasks ? tasks.length : 0})
        </ColumnTitle>
      </TitleWrapper>
      {tasks &&
        tasks.map(task => (
          <Task
            key={task.id}
            task={task}
            boardData={boardData}
          />
        ))}
    </ColumnWrapper>
  )
}

export default Column
