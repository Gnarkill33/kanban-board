import { ModalWrapper } from '@/components/ModalWrapper/ModalWrapper'
import { useUpdateBoardMutation } from '@features/boards/api/boardsApiSlice'
import { Button, Input } from '@/components'
import { useFieldArray, useForm } from 'react-hook-form'
import { AddColumnButton, ColumnContainer } from './EditBoardModal.styles'
import { BoardUpdateApiResponse } from '@features/boards/model/boardsApiSlice.types'
import { Wrapper } from '../Wrapper/Wrapper '

export const EditBoardModal = () => {
  const { control, register, handleSubmit } = useForm<BoardUpdateApiResponse>({
    defaultValues: {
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
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'columns',
  })

  const [updateBoard, { isLoading }] = useUpdateBoardMutation()

  const addNewColumnHandler = (event: React.FormEvent) => {
    event.preventDefault()
    return append({ title: ``, description: '', id: '', boardId: '', tasks: [] })
  }
  const deleteColumnHandler = (event: React.FormEvent, indexDelete: number | undefined) => {
    event.preventDefault()
    return remove(indexDelete)
  }

  const onSubmit = async (updateBoardData: BoardUpdateApiResponse) => {
    const { data } = await updateBoard(updateBoardData)
    console.log(data)
  }

  return (
    <ModalWrapper title='Редактировать доску'>
      <form onSubmit={handleSubmit(updateBoardData => onSubmit(updateBoardData))}>
        <Wrapper>
          <Input
            name='title'
            title='Название'
            type='text'
            //@ts-ignore
            register={register}
          />

          <ColumnContainer>
            {fields.map((field, index) => {
              return (
                <Input
                  key={index}
                  name={`columns.${index}.title`}
                  placeholder='Название колонки'
                  withDeleteButton={true}
                  //@ts-ignore
                  register={register}
                  index={index}
                  deleteOnClick={deleteColumnHandler}
                />
              )
            })}
            <AddColumnButton onClick={event => addNewColumnHandler(event)}>+ Добавить новую колонку</AddColumnButton>
          </ColumnContainer>

          <Button
            type='submit'
            title='Сохранить'
            isDisabled={isLoading}
          />
        </Wrapper>
      </form>
    </ModalWrapper>
  )
}
