import Select from 'react-select'

import { ModalWrapper } from '@/components/ModalWrapper/ModalWrapper'

import { ContainerSubtasks, Description, Status, Subtasks, TaskDetailWrapper } from './TaskDetailModal.styles'
import { TotalSubtasks } from '../Task/Task.styles'
import { ITaskDetailModalProps } from './TaskDetailModal.types'

const mockOptions = [
  { value: 'done', label: 'Завершено' },
  { value: 'inprogress', label: 'В работе' },
  { value: 'backlog', label: 'Бэклог' },
]

const mockSubtasks = [
  {
    id: '1',
    title: 'Research competitor pricing and business models',
  },
  {
    id: '2',
    title: 'Build UI for search',
  },
]
export const TaskDetailModal = ({ title, description }: ITaskDetailModalProps) => {
  return (
    <ModalWrapper title={title}>
      <TaskDetailWrapper>
        <Description>{description}1213213</Description>
        <ContainerSubtasks>
          <TotalSubtasks>2 из {mockSubtasks.length} подзадач </TotalSubtasks>
          <Subtasks>
            {mockSubtasks.map(subtask => (
              <div key={subtask.id}>{subtask.title}</div>
            ))}
          </Subtasks>
        </ContainerSubtasks>
        <Status>
          Статус
          <Select options={mockOptions} />
        </Status>
      </TaskDetailWrapper>
    </ModalWrapper>
  )
}
export default TaskDetailModal
