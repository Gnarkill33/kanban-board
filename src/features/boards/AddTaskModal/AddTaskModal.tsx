import { ModalWrapper } from '@/components/ModalWrapper/ModalWrapper'
import { TextArea } from '@/components/TextArea/TextArea'
import { Button, Input } from '@/components'
import { SelectComponent } from '@/components/Select/Select'

import { SubTasksContainer, TaskModalWrapper } from './AddTaskModal.styles'

export const AddTaskModal = () => {
  return (
    <ModalWrapper title='Добавить новую задачу'>
      <>
        <TaskModalWrapper>
          <Input
            name='taskName'
            title='Заголовок'
            placeholder='Например, Take coffee break'
            //@ts-ignore
            register={() => {}}
          />
          <TextArea
            title='Описание'
            placeholder='Например,  It’s always good to take a break. This 15 minute break will recharge the batteries a little.'
          />
          <SubTasksContainer>
            <Input
              name='subTaskName'
              title='Подзадачи'
              placeholder='Например, Make coffee'
              //@ts-ignore
              register={() => {}}
              withDeleteButton
            />
            <Input
              name='subTaskName'
              placeholder='Например, Drink coffee & smile'
              //@ts-ignore
              register={() => {}}
              withDeleteButton
            />
            <Button
              title='+ Добавить новую задачу'
              isDisabled={false}
              secondary
            />
          </SubTasksContainer>
          <SelectComponent title='Статус' />
          <Button
            title='Создать'
            isDisabled={false}
          />
        </TaskModalWrapper>
      </>
    </ModalWrapper>
  )
}
