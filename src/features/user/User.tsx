import { useNavigate } from 'react-router-dom'
import { SubmitHandler, useForm } from 'react-hook-form'
import { useAppDispatch } from '../../app/hooks'
import { addAuthUser } from '../../app/slice/authUser.slice'
import { FormValues } from '../../models.ts/models'
import { useLoginUserMutation } from './userApiSlice'
import { LoginPage } from '../../pages'

export const User = () => {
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
    <>
      <LoginPage
        submit={handleSubmit(authData => sendAuth(authData))}
        register={register}
        isLoading={isLoading}
      />
    </>
  )
}
