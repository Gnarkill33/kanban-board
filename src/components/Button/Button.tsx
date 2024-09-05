import { ButtonContainer } from './Button.styles'

export interface IButtonProps {
  title: string
  type?: string
  isDisabled: boolean
}

export const Button = ({ title, isDisabled, type }: IButtonProps) => {
  return (
    <ButtonContainer
      disabled={isDisabled}
      type='submit'
    >
      {title}
    </ButtonContainer>
  )
}
