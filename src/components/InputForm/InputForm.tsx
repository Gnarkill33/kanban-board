import { LabelContainer, InputContainer } from './InputForm.styles'
import { IInput } from './InputForm.types'

export const Input = ({ name, title, register, type, placeholder }: IInput) => {
  return (
    <LabelContainer id={`${name}`}>
      {title}
      <InputContainer
        placeholder={placeholder}
        type={type}
        {...register(`${name}`)}
      />
    </LabelContainer>
  )
}
