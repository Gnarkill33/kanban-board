import { MouseEvent } from 'react'

import { UseFormRegister } from 'react-hook-form'

import { FormValues } from '@/models'

import { LabelContainer, InputContainer, DeleteButton, InputWrapper } from './Input.styles'

export interface IInputProps {
  name: string
  title: string
  register: UseFormRegister<FormValues>
  type?: string
  placeholder: string
  withDeleteButton?: boolean
  onDeleteClick?: (event: MouseEvent<HTMLButtonElement>, index?: number) => void
  index?: number
}

export const Input = ({
  name,
  title,
  register,
  type = 'text',
  placeholder,
  withDeleteButton,
  onDeleteClick,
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
          <DeleteButton onClick={event => onDeleteClick && onDeleteClick(event, index)}>&#10005;</DeleteButton>
        )}
      </InputWrapper>
    </LabelContainer>
  )
}
