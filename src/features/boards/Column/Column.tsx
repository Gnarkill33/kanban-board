import { ColumnWrapper, ColumnTitle, Dot, TitleWrapper } from './Column.styles'

import Task from '../Task/Task'
import { ITask } from '../model/boardsApiSlice.types'

interface IColumnProps {
  title: string
  tasks?: ITask[]
}

const Column = ({ title, tasks }: IColumnProps) => {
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
            title={task.title}
          />
        ))}
    </ColumnWrapper>
  )
}

export default Column
