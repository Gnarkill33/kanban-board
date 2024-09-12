import { useForm } from 'react-hook-form'
import { Button, Input } from '@components'
import { FormValues } from '@models'
import { Wrapper } from '@features/user/components'

interface IRegisterFormProps {
  isLoading: boolean
  sendAuth: (authData: FormValues) => {}
}

export const RegisterForm = ({ isLoading, sendAuth }: IRegisterFormProps) => {
  const { register, handleSubmit, reset } = useForm<FormValues>({
    defaultValues: {
      username: '',
      email: '',
      password: '',
    },
  })

  return (
    <form onSubmit={handleSubmit(registerData => sendAuth(registerData))}>
      <Wrapper>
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
          title='Регистрация'
          type='submit'
          isDisabled={isLoading}
        />
      </Wrapper>
    </form>
  )
}
