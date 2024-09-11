import { ButtonContainer } from './Button.styles'

export interface IButton {
  title: string
  type?: 'button' | 'submit' | 'reset'
  isDisabled: boolean
}

export const Button = ({ title, isDisabled, type }: IButton) => {
  return (
    <ButtonContainer
      disabled={isDisabled}
      type={type}
    >
      {title}
    </ButtonContainer>
  )
}
