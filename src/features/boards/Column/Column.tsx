import { ColumnWrapper, ColumnTitle, Dot, TitleWrapper } from './Column.styles'

import Task from '../Task/Task'

interface IColumnProps {
  title: string
}

const mockTasks = [
  {
    id: '1',
    title: 'Build UI for onboarding flow',
    description: 'Описание задачи 1',
    status: 'in-progress',
    columnId: 'column-1',
  },
  {
    id: '2',
    title: 'Build UI for search',
    description: 'Описание задачи 2',
    status: 'completed',
    columnId: 'column-1',
  },
  {
    id: '3',
    title: 'Create template structures',
    description: 'Описание задачи 3',
    status: 'in-progress',
    columnId: 'column-1',
  },
  {
    id: '4',
    title: 'QA and test all major user journeys',
    description: 'Описание задачи 4',
    status: 'completed',
    columnId: 'column-1',
  },
]

const Column = ({ title }: IColumnProps) => {
  return (
    <ColumnWrapper>
      <TitleWrapper>
        <Dot />
        <ColumnTitle>
          {title} ({mockTasks.length})
        </ColumnTitle>
      </TitleWrapper>
      {mockTasks.map(task => (
        <Task
          key={task.id}
          title={task.title}
        />
      ))}
    </ColumnWrapper>
  )
}

export default Column
