import DotsIcon from '@assets/icons/dots.svg?react'
import { useModal } from '@/hooks/useModal'
import { IBoardsApiResponse } from '@/features/boards/model/boardsApiSlice.types'

import { Wrapper, ButtonContainer, TitleButtonContainer } from './Header.styles'

import { Button } from '../Button/Button'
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
            {/* @ts-ignore */}
            <DotsIcon onClick={modalIsOpen ? closeModal : openModal} />
            {modalIsOpen && <BoardPopup onClose={closeModal} />}
          </div>
        </ButtonContainer>
      </TitleButtonContainer>
    </Wrapper>
  )
}
