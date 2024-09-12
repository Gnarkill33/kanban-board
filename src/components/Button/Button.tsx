import { ButtonContainer } from './Button.styles'

export interface IButtonProps {
  title: string
  type?: 'button' | 'submit' | 'reset'
  isDisabled: boolean
}

export const Button = ({ title, isDisabled, type = 'submit' }: IButtonProps) => {
  return (
    <ButtonContainer
      disabled={isDisabled}
      type={type}
    >
      {title}
    </ButtonContainer>
  )
}
