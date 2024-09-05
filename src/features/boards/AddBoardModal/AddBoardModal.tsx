import { ModalWrapper } from '../../../components/ModalWrapper/ModalWrapper'
import { Input } from '../../../components/Input/Input'
import { Button } from '../../../components/Button/Button'
import { ColumnContainer, AddColumnButton } from './AddBoardModal.styles'

export const AddBoardModal = () => {
  return (
    <ModalWrapper title='Создать новую доску'>
      <>
        <Input
          name='board-name'
          title='Название'
          placeholder='Название доски'
          //@ts-ignore
          register={false}
        />
        <ColumnContainer>
          <Input
            name='column-name'
            title='Колонки'
            placeholder='Название колонки'
            withDeleteButton={true}
            //@ts-ignore
            register={false}
          />
        </ColumnContainer>
        <AddColumnButton>+ Добавить новую колонку</AddColumnButton>
        <Button
          title='Создать новую доску'
          //@ts-ignore
          isDisabled={false}
        />
      </>
    </ModalWrapper>
  )
}
