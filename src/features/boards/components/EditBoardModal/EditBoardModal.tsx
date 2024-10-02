import { useFieldArray, useForm } from 'react-hook-form'

import { useUpdateBoardMutation } from '@features/boards/api/boardsApiSlice'
import { Button, Input, ModalWrapper } from '@/components'
import { IBoardsApiResponse } from '@features/boards/model/boardsApiSlice.types'

import { ColumnContainer, Form, Title } from './EditBoardModal.styles'

export const EditBoardModal = () => {
  const dataBoard = {
    id: '66dff2fcd03064c7066dba1e',
    title: 'Updated Board Title',
    description: 'Updated description for the board',
    userId: '66d801e783ba6b9add83b7f3',
    columns: [
      {
        id: '66ec3252a432b3d148bd2dac',
        title: 'test Timur',
        description: 'Updated Column 2 description',
        boardId: '66dff2fcd03064c7066dba1e',
        tasks: [],
      },
      {
        id: '66ec3588994f06151db4ba62',
        title: 'New Column from new request',
        description: 'Description for new column 2',
        boardId: '66dff2fcd03064c7066dba1e',
        tasks: [],
      },
    ],
  }

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IBoardsApiResponse>({
    defaultValues: {
      id: dataBoard.id,
      title: dataBoard.title,
      description: dataBoard.description,
      userId: dataBoard.userId,
      columns: [
        ...dataBoard.columns.map(column => ({
          id: column.id,
          title: column.title,
          description: column.description,
          boardId: column.boardId,
          tasks: column.tasks,
        })),
      ],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'columns',
  })

  const [updateBoard, { isLoading }] = useUpdateBoardMutation()

  const addNewColumnHandler = () => {
    return append({ title: '', description: '', id: '', boardId: '', tasks: [] })
  }
  const deleteColumnHandler = (event: React.FormEvent, indexDelete: number | undefined) => {
    event.preventDefault()
    return remove(indexDelete)
  }

  const onSubmit = async (updateBoardData: IBoardsApiResponse) => {
    await updateBoard(updateBoardData)
  }

  return (
    <ModalWrapper title={`Редактировать доску ${dataBoard.title}`}>
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Input
          name='title'
          title='Название'
          type='text'
          placeholder='Название доски'
          //@ts-ignore
          register={register}
          isRequired
          isValid={!errors['title']}
        />

        <ColumnContainer>
          <Title>Колонки</Title>
          {fields.map((field, index) => {
            return (
              <Input
                key={index}
                name={`columns.${index}.title`}
                placeholder='Название колонки'
                withDeleteButton
                //@ts-ignore
                register={register}
                index={index}
                onDeleteClick={deleteColumnHandler}
                isRequired
                isValid={!errors?.columns?.[index]}
              />
            )
          })}
          <Button
            type='button'
            title='+ Добавить новую колонку'
            isDisabled={false}
            secondary
            onClick={addNewColumnHandler}
          />
        </ColumnContainer>

        <Button
          title='Сохранить'
          isDisabled={isLoading}
        />
      </Form>
    </ModalWrapper>
  )
}
