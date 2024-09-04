import { ContainerLinks, NavLink } from './NavLogin.styles'

export const NavLogin = ({ location }: { location: string }) => {
  return (
    <ContainerLinks>
      <NavLink
        to='/register'
        location={location === 'register'}
      >
        Регистрация
      </NavLink>
      <NavLink
        location={location === 'login'}
        to='/login'
      >
        Вход
      </NavLink>
    </ContainerLinks>
  )
}
