import { useForm } from 'react-hook-form'
import { Button, Input } from '..'
import { FormValues } from '../../models'
import { Form } from './RegisterForm.styles'

export const RegisterForm = ({ isLoading, sendAuth }) => {
  const { register, handleSubmit, reset } = useForm<FormValues>({
    defaultValues: {
      username: '',
      email: '',
      password: '',
    },
  })

  return (
    <Form onSubmit={handleSubmit(registerData => sendAuth(registerData))}>
      <Input
        title='Имя'
        type='text'
        name='username'
        register={register}
        placeholder='Константин'
      />
      <Input
        title='E-mail'
        type='text'
        name='email'
        register={register}
        placeholder='exampl@gmail.com'
      />
      <Input
        title='Пароль'
        type='password'
        name='password'
        register={register}
        placeholder='******'
      />
      <Button
        title='Регистрация'
        type='submit'
        isDisabled={isLoading}
      />
    </Form>
  )
}
