import { LabelContainer, InputContainer, DeleteButton, InputWrapper } from './Input.styles'
import { IInputProps } from './Input.types'

export const Input = ({
  name,
  title,
  register,
  type = 'text',
  placeholder,
  withDeleteButton,
  deleteOnClick,
  index,
}: IInputProps) => {
  return (
    <LabelContainer id={`${name}`}>
      {title}
      <InputWrapper>
        <InputContainer
          placeholder={placeholder}
          type={type}
          //@ts-ignore
          {...register(`${name}`)}
        />
        {withDeleteButton && (
          <DeleteButton onClick={event => deleteOnClick && deleteOnClick(event, index)}>&#10005;</DeleteButton>
        )}
      </InputWrapper>
    </LabelContainer>
  )
}
