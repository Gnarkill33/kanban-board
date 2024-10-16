import { useModal } from '@/hooks/useModal'
import { DotsButton, Button } from '@components'

import { Wrapper, ButtonContainer, TitleButtonContainer } from './Header.styles'

import { IBoardsApiResponse } from '../../api/boardsApiSlice.types'
import BoardPopup from '../BoardPopup/BoardPopup'

interface IHeaderProps {
  boardData: IBoardsApiResponse
}

export const Header = ({ boardData }: IHeaderProps) => {
  const { modalIsOpen, openModal, closeModal } = useModal({})

  return (
    <Wrapper>
      <div style={{ width: '300px' }}>{/* картинка */}</div>
      <TitleButtonContainer>
        <div>{boardData.title}</div>
        <ButtonContainer>
          <Button
            title='Добавить задачу'
            type='submit'
            isDisabled={false}
          />
          <div style={{ position: 'relative' }}>
            <DotsButton onClick={modalIsOpen ? closeModal : openModal} />
            {modalIsOpen && <BoardPopup onClose={closeModal} />}
          </div>
        </ButtonContainer>
      </TitleButtonContainer>
    </Wrapper>
  )
}
