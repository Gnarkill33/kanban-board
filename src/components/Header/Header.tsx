import DotsIcon from '@assets/icons/dots.svg?react'
import { useModal } from '@/hooks/useModal'

import { Wrapper, ButtonContainer, TitleButtonContainer } from './Header.styles'

import { Button } from '../Button/Button'
import BoardPopup from '../BoardPopup/BoardPopup'

export const Header = () => {
  const { modalIsOpen, openModal, closeModal } = useModal({})

  return (
    <Wrapper>
      <div style={{ width: '300px' }}>{/* картинка */}</div>
      <TitleButtonContainer>
        <div>Platform Launch</div>
        <ButtonContainer>
          <Button
            title='Добавить задачу'
            type='submit'
            isDisabled={false}
          />
          <div style={{ position: 'relative' }}>
            <DotsIcon onClick={modalIsOpen ? closeModal : openModal} />
            {modalIsOpen && <BoardPopup onClose={closeModal} />}
          </div>
        </ButtonContainer>
      </TitleButtonContainer>
    </Wrapper>
  )
}
