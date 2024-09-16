import { TaskWrapper, Title, TotalSubtasks } from './Task.styles'
import { ITaskProps } from './Task.types'


const Task = ({ title }: ITaskProps) => (
  <TaskWrapper>
    <Title>{title}</Title>
    <TotalSubtasks>2 из 2 подзадач</TotalSubtasks>
  </TaskWrapper>
)

export default Task
