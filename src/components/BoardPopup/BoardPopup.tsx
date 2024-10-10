import { useEffect, useRef } from 'react'

import { PopupContainer, ButtonContainer, StyledButton } from './BoardPopup.styles'

interface BoardPopupProps {
  onClose: () => void
}

const BoardPopup: React.FC<BoardPopupProps> = ({ onClose }) => {
  const ref = useRef(null)
  const handleClickOutside = event => {
    if (ref.current && !ref.current.contains(event.target)) {
      onClose()
    }
  }

  useEffect(() => {
    document.addEventListener('click', handleClickOutside, true)
    return () => {
      document.removeEventListener('click', handleClickOutside, true)
    }
  }, [])

  return (
    <PopupContainer ref={ref}>
      <ButtonContainer>
        <StyledButton
          buttonType='edit'
          onClick={onClose}
        >
          Редактировать доску
        </StyledButton>
        <StyledButton
          buttonType='delete'
          onClick={onClose}
        >
          Удалить доску
        </StyledButton>
      </ButtonContainer>
    </PopupContainer>
  )
}

export default BoardPopup
