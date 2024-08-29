import { Container, Wrapper, Image, Form } from './AuthUser.styles'
import { SubmitHandler, useForm } from 'react-hook-form'
import { Input } from '../../components/InputForm/InputForm'
import { Button } from '../../components/Button/Button'
import { FormValues } from '../../components/InputForm/InputForm.types'
import { useAuthUserMutation } from './authUserApiSlice'
import { useNavigate } from 'react-router-dom'
import imgLogo from '../../assets/img/logo.svg'
import { addAuthUser } from '../../app/slice/authUser.slice'
import { useAppDispatch } from '../../app/hooks'

export const AuthUser = () => {
  const { register, handleSubmit, reset } = useForm<FormValues>({
    defaultValues: {
      username: '',
      password: '',
    },
  })

  const dispatch = useAppDispatch()

  const [AuthUser, { isLoading, isError, error }] = useAuthUserMutation()
  const navigate = useNavigate()

  const sendAuth: SubmitHandler<FormValues> = async (authData: any) => {
    try {
      const { data } = await AuthUser(authData)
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
        <Image
          src={`${imgLogo}`}
          alt='логотип'
          width={152}
          height={25}
        />

        <Form onSubmit={handleSubmit(authData => sendAuth(authData))}>
          <Input
            title={'E-mail'}
            type={'text'}
            name={'username'}
            register={register}
            placeholder={'examplw@gmail.com'}
          />
          <Input
            title={'Пароль'}
            type={'password'}
            name={'password'}
            register={register}
            placeholder={'******'}
          />
          <Button
            name={'Войти'}
            htmlType='submit'
            disabled={isLoading}
          />
        </Form>
      </Wrapper>
    </Container>
  )
}
