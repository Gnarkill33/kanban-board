import { UseFormRegister } from 'react-hook-form'
import { FormValues } from '../../models'

export interface IInputProps {
  name: string
  title: string
  register: UseFormRegister<FormValues>
  type?: string
  placeholder: string
  withDeleteButton?: boolean
  deleteOnClick?: (event: React.FormEvent, index: number | undefined) => void
  index?: number
}
