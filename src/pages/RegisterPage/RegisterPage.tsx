import { useForm } from 'react-hook-form'
import { Button, Input, Logo, NavLogin } from '../../components'
import { FormValues } from '../../models'
import { Container, Form, Wrapper } from './RegisterPage.style'
import { useLocation, useNavigate } from 'react-router-dom'
import { useRegisterUserMutation } from '../../features/user/userApiSlice'
import { useAppDispatch } from '../../app/hooks'
import { addAuthUser } from '../../features/user/userSlice'

export const RegisterPage = () => {
  const { register, handleSubmit, reset } = useForm<FormValues>({
    defaultValues: {
      username: '',
      email: '',
      password: '',
    },
  })

  const [registerUser, { isLoading, isError, error }] = useRegisterUserMutation()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const location = useLocation().pathname.replace('/', '')

  const sendAuth = async (registerData: FormValues) => {
    try {
      const { data } = await registerUser(registerData)
      if (data) {
        localStorage.setItem('token', data.access_token)
        dispatch(addAuthUser(data.user))
        navigate('/')
      }
    } catch (error) {
      console.error('Authentication failed:', error)
    }
  }

  return (
    <Container>
      <Wrapper>
        <Logo marginBottom='80px' />
        <NavLogin location={location} />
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
      </Wrapper>
    </Container>
  )
}
