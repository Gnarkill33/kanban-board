import { useRef, useState } from 'react'

import Select, { SingleValue } from 'react-select'

import { useClickOutside } from '@/hooks/useClickOutside'
import { useModal } from '@/hooks/useModal'
import { ModalWrapper } from '@/components'
import { Checkbox } from '@/components/Checkbox/Checkbox'
import { useUpdateTaskStatusMutation } from '@features/boards/api/taskApiSlice'

import {
  ContainerSubtasks,
  Description,
  Status,
  Subtasks,
  TaskDetailWrapper,
  Popup,
  ButtonInPopup,
} from './TaskDetailModal.styles'

import { TotalSubtasks } from '../../components/Task/Task.styles'
import { IBoardsApiResponse, ISubtask, ITask } from '../../api/boardsApiSlice.types'

interface ITaskDetailModalProps {
  task: ITask
  boardData: IBoardsApiResponse
  onClose: (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => void
}

type OptionType = {
  value: string
  label: string | null
}

const TaskDetailModal = ({ task, boardData, onClose }: ITaskDetailModalProps) => {
  const { status, description, title, subtasks, id } = task
  const { columns } = boardData

  const columnStatusValues = columns?.map(column => column.title) || []
  const taskStatusOptions = columnStatusValues.map(value => ({ value: value, label: value }))

  function getStatusByValue(taskStatusOptions: OptionType[], status: string) {
    const taskStatusOption = taskStatusOptions.find((option: OptionType) => option.value === status)
    return taskStatusOption ? taskStatusOption.label : null
  }

  const [subtasksState, setSubtasksState] = useState<ISubtask[]>(subtasks)

  const [selectedStatus, setSelectedStatus] = useState<OptionType>({
    value: status,
    label: getStatusByValue(taskStatusOptions, status),
  })

  const [updateTaskData] = useUpdateTaskStatusMutation()

  const updateSubtaskStatusHandler = async (updatedSubtasks: ISubtask[]) => {
    await updateTaskData({ id, field: { subtasks: updatedSubtasks } })
  }

  const updateStatusHandler = async (selectedStatus: string, subtasksState: ISubtask[]) => {
    await updateTaskData({ field: { status: selectedStatus, subtasks: subtasksState }, id })
  }

  const { modalIsOpen, openModal, closeModal } = useModal({ onClose() {} })

  const popupRef = useRef<HTMLDivElement>(null)

  useClickOutside(popupRef, closeModal)

  return (
    <ModalWrapper
      title={title}
      closeModal={onClose}
      withDotsBtn
      onDotsBtnClick={modalIsOpen ? closeModal : openModal}
    >
      <TaskDetailWrapper>
        {modalIsOpen && (
          <Popup ref={popupRef}>
            <ButtonInPopup $isWarning={false}>Редактировать задачу</ButtonInPopup>
            <ButtonInPopup $isWarning>Удалить задачу</ButtonInPopup>
          </Popup>
        )}

        <Description>{description}</Description>
        <ContainerSubtasks>
          <TotalSubtasks>
            {subtasksState.filter(subtask => subtask.isDone).length} из {subtasksState.length} подзадач{' '}
          </TotalSubtasks>
          <Subtasks>
            {subtasksState.map(subtask => (
              <Checkbox
                key={subtask.id}
                title={subtask.title}
                isChecked={subtask.isDone}
                onChange={() => {
                  const updatedSubtasks = subtasksState.map(prevSubtask => {
                    return {
                      ...prevSubtask,
                      isDone: prevSubtask.id === subtask.id ? !prevSubtask.isDone : prevSubtask.isDone,
                    }
                  })
                  setSubtasksState(updatedSubtasks)
                  updateSubtaskStatusHandler(updatedSubtasks)
                }}
              />
            ))}
          </Subtasks>
        </ContainerSubtasks>
        <Status>
          Статус
          <Select
            onChange={(newValue: SingleValue<OptionType>) => {
              const newStatus = { value: newValue?.value ?? '', label: newValue?.label ?? '' }
              setSelectedStatus(newStatus)
              updateStatusHandler(newStatus.value, subtasksState)
            }}
            value={selectedStatus}
            options={taskStatusOptions}
            defaultValue={taskStatusOptions[0]}
          />
        </Status>
      </TaskDetailWrapper>
    </ModalWrapper>
  )
}

export default TaskDetailModal
