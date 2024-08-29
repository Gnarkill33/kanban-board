import { useAppDispatch } from '../../app/hooks'
import { addAuthUser } from '../../app/slice/authUser.slice'
import { IProps } from './AuthProvider.types'

export const AuthProvider = (props: IProps) => {
  const dispatch = useAppDispatch()
  const token = localStorage.getItem('token')
  const getUser = async () => {
    const response = await fetch('http://31.128.38.203/auth/profile', {
      method: 'GET',
      headers: {
        Authorization: 'Bearer ' + token,
      },
    })
    const data = await response.json()
    dispatch(addAuthUser(data))
  }
  if (token) {
    getUser()
  }

  return <>{props.children}</>
}
