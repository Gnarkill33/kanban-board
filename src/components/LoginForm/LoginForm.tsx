import { useForm } from 'react-hook-form'
import { Input, Button } from '../../components'
import { FormValues } from '../../models'
import { Form } from './LoginForm.style'

export const LoginForm = ({ isLoading, sendAuth }) => {
  const { register, handleSubmit, reset } = useForm<FormValues>({
    defaultValues: {
      email: '',
      password: '',
    },
  })

  return (
    <Form onSubmit={handleSubmit(authData => sendAuth(authData))}>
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
        title='Войти'
        type='submit'
        isDisabled={isLoading}
      />
    </Form>
  )
}
