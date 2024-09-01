import { Button, Input, Logo } from '../../components'
import { Container, Wrapper, Form } from './LoginPage.styles'
import { ILoginPageProps } from './LoginPage.types'

export const LoginPage = ({ register, submit, isLoading }: ILoginPageProps) => {
  return (
    <Container>
      <Wrapper>
        <Logo />
        <Form onSubmit={submit}>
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
            htmlType='submit'
            isDisabled={isLoading}
          />
        </Form>
      </Wrapper>
    </Container>
  )
}
