import { ButtonContainer } from './Button.styles'

export interface IButtonProps {
  title: string
  htmlType: 'submit'
  isDisabled: boolean
}

export const Button = ({ title, isDisabled, htmlType }: IButtonProps) => {
  return (
    <ButtonContainer
      disabled={isDisabled}
      type={htmlType}
    >
      {title}
    </ButtonContainer>
  )
}
