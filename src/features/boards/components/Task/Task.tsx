import { useParams } from 'react-router-dom'

import { useModal } from '@/hooks/useModal'
import { useGetBoardByIdQuery } from '@features/boards/api/boardsApiSlice'

import { TaskWrapper, Title, TotalSubtasks } from './Task.styles'

import TaskDetailModal from '../../modals/TaskDetailModal/TaskDetailModal'
import { IBoardsApiResponse, ITask } from '../../api/boardsApiSlice.types'
interface ITaskProps {
  task: ITask
  boardData: IBoardsApiResponse
}

const Task = ({ task, boardData }: ITaskProps) => {
  const { subtasks } = task
  const { id } = useParams()
  const { refetch } = useGetBoardByIdQuery(id ?? '')
  const { modalIsOpen, openModal, closeModal } = useModal({ onClose: refetch })

  return (
    <TaskWrapper onClick={openModal}>
      <Title>{task.title}</Title>
      <TotalSubtasks>
        {subtasks.filter(subtask => subtask.isDone).length} из {subtasks.length} подзадач
      </TotalSubtasks>
      {modalIsOpen && (
        <TaskDetailModal
          task={task}
          boardData={boardData}
          onClose={closeModal}
        />
      )}
    </TaskWrapper>
  )
}

export default Task
