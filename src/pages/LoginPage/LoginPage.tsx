import { SubmitHandler, useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { Button, Input, Logo } from '../../components'
import { useAppDispatch } from '../../app/hooks'
import { useLoginUserMutation } from '../../features/user/userApiSlice'
import { addAuthUser } from '../../features/user/userSlice'
import { FormValues } from '../../models'
import { Container, Wrapper, Form, AppLogo } from './LoginPage.styles'

export const LoginPage = () => {
  const { register, handleSubmit, reset } = useForm<FormValues>({
    defaultValues: {
      username: '',
      password: '',
    },
  })

  const dispatch = useAppDispatch()

  const [loginUser, { isLoading, isError, error }] = useLoginUserMutation()

  const navigate = useNavigate()

  const sendAuth: SubmitHandler<FormValues> = async (authData: any) => {
    try {
      const { data } = await loginUser(authData)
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
        <AppLogo>
          <Logo />
        </AppLogo>
        <Form onSubmit={handleSubmit(authData => sendAuth(authData))}>
          <Input
            title='E-mail'
            type='text'
            name='username'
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
      </Wrapper>
    </Container>
  )
}
