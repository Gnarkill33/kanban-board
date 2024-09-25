import Select from 'react-select'

import { ModalWrapper } from '@/components/ModalWrapper/ModalWrapper'

import { Description, StatusSubtasks, Sub, Subtasks, TaskDetailWrapper } from './TaskDetailModal.styles'
interface ITaskProps {
  title: string
  description: string
  subtasks: string
  statussubtasks: string
}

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
export const TaskDetailModal = ({ title, description }: ITaskProps) => {
  return (
    <ModalWrapper title={title}>
      <>
        <TaskDetailWrapper>
          <Description>{description}1213213</Description>
          <Sub>2 из 2 подзадач</Sub>
          <Subtasks>
            {mockSubtasks.map(subtasks => (
              <div key={subtasks.id}>{subtasks.title}</div>
            ))}
          </Subtasks>
          <StatusSubtasks>
            Статус
            <Select options={mockOptions} />
          </StatusSubtasks>
        </TaskDetailWrapper>
      </>
    </ModalWrapper>
  )
}
export default TaskDetailModal
