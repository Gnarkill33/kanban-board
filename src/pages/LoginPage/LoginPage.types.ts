import { FormEventHandler } from 'react'
import { UseFormRegister } from 'react-hook-form'
import { FormValues } from '../../models.ts/models'

export interface ILoginPageProps {
  register: UseFormRegister<FormValues>
  submit: FormEventHandler<HTMLFormElement>
  isLoading: boolean
}
