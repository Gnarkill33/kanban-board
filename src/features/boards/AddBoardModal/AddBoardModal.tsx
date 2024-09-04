import { Input } from '../../../components/Input/Input'
import { Button } from '../../../components/Button/Button'
import { Wrapper, AddColumnButton } from './AddBoardModal.styles'

export const AddBoardModal = () => {
  return (
    <Wrapper>
      <Input
        name='board-name'
        type='text'
        title='Название'
        placeholder='Название доски'
        //@ts-ignore
        register={false}
      />
      <Input
        name='column-name'
        type='text'
        title='Колонки'
        placeholder='Название колонки'
        withDeleteButton={true}
        //@ts-ignore
        register={false}
      />
      <AddColumnButton>+ Добавить новую колонку</AddColumnButton>
      <Button
        title='Создать новую доску'
        type='submit'
        //@ts-ignore
        isDisabled={false}
      />
    </Wrapper>
  )
}
