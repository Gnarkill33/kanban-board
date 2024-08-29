import { ButtonContainer } from './Button.styles'

export interface IButton {
  name: string
  htmlType: string
  disabled: boolean
}

export const Button = ({ name, disabled }: IButton) => {
  return <ButtonContainer disabled={disabled}>{name}</ButtonContainer>
}
