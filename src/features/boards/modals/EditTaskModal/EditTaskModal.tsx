import { useForm } from 'react-hook-form'

import { Button, Input, ModalWrapper, TextArea, SelectComponent } from '@/components'

import { Form, SubTasksContainer } from './EditTaskModal.styled'

export const EditTaskModal = () => {
  const mockData = {
    title: 'Important task',
  }

  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm()

  return (
    <ModalWrapper title={`Редактировать задачу ${mockData.title}`}>
      <Form onSubmit={handleSubmit(() => {})}>
        <Input
          name='taskName'
          title='Заголовок'
          placeholder='Название задачи'
          // @ts-ignore
          register={register}
          isRequired
          isValid={!errors['title']}
        />
        <TextArea
          title='Описание'
          placeholder='Например, It’s always good to take a break. This 15 minute break will recharge the batteries a little.'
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
          title='Сохранить'
          isDisabled={false}
        />
      </Form>
    </ModalWrapper>
  )
}
