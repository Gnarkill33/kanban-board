import { UseFormRegister } from 'react-hook-form'

export interface FormValues {
  username: string
  password: string
}

export interface IInput {
  name: 'username' | 'password'
  title: string
  register: UseFormRegister<FormValues>
  type: string
  placeholder: string
}
