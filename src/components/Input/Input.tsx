import { LabelContainer, InputContainer } from './Input.styles'
import { IInputProps } from './Input.types'

export const Input = ({ name, title, register, type, placeholder }: IInputProps) => {
  return (
    <LabelContainer id={`${name}`}>
      {title}
      <InputContainer
        placeholder={placeholder}
        type={type}
        //@ts-ignore
        {...register(`${name}`)}
      />
    </LabelContainer>
  )
}
