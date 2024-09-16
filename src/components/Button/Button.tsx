import { ButtonContainer } from './Button.styles'

export interface IButtonProps {
  title: string
  type?: 'button' | 'submit' | 'reset'
  isDisabled: boolean
  width?: string
}

export const Button = ({ width='245', title, isDisabled, type = 'submit' }: IButtonProps) => {
  return (
    <ButtonContainer
      width={width}
      disabled={isDisabled}
      type={type}
    >
      {title}
    </ButtonContainer>
  )
}
