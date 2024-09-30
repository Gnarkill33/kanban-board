import { ButtonContainer } from './Button.styles'

export interface IButtonProps {
  title: string
  type?: 'button' | 'submit' | 'reset'
  isDisabled: boolean
  width?: string
  secondary?: boolean
  onClick?: (event: React.FormEvent) => void
}

export const Button = ({ width, title, isDisabled, type = 'submit', secondary = false, onClick }: IButtonProps) => {
  const buttonHandler = (event: React.FormEvent) => {
    if (onClick) {
      event.preventDefault()
      onClick(event)
    }
  }
  return (
    <ButtonContainer
      width={width}
      disabled={isDisabled}
      type={type}
      $secondary={secondary}
      onClick={buttonHandler}
    >
      {title}
    </ButtonContainer>
  )
}
