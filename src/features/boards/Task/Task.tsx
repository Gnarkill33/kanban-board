import { TaskWrapper, Title, TotalSubtasks } from './Task.styles'
import { ITask } from './Task.types'


const Task = (props: ITask) => (
  <TaskWrapper>
    <Title>{props.title}</Title>
    <TotalSubtasks>2 из 2 подзадач</TotalSubtasks>
  </TaskWrapper>
)

export default Task
