import { UseFormRegister } from 'react-hook-form'
import { FormValues } from '../../models.ts/models'

export interface IInputProps {
  name: string
  title: string
  register: UseFormRegister<FormValues>
  type: string
  placeholder: string
}
