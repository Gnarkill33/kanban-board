import { useForm } from 'react-hook-form'
import { Input, Button } from '@components'
import { FormValues } from '@/models'
import { Wrapper } from '@features/user/components/'

interface ILoginFormProps {
  isLoading: boolean
  sendAuth: (authData: FormValues) => {}
}

export const LoginForm = ({ isLoading, sendAuth }: ILoginFormProps) => {
  const { register, handleSubmit, reset } = useForm<FormValues>({
    defaultValues: {
      email: '',
      password: '',
    },
  })

  return (
    <form onSubmit={handleSubmit(authData => sendAuth(authData))}>
      <Wrapper>
        <Input
          title='E-mail'
          type='text'
          name='email'
          register={register}
          placeholder='example@gmail.com'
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
      </Wrapper>
    </form>
  )
}
