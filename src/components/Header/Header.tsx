import { Button } from '../Button/Button';
import { Wrapper, Title, ButtonContainer, StyledButton, SvgImage, TitleButtonContainer } from './Header.styles'
import React from 'react'

const Header = () => {
  return (
    <Wrapper>
      <div style={{ width: '300px' }}>{/* картинка */}</div>
      <TitleButtonContainer>
        <Title>Platform Launch</Title>
        <ButtonContainer>
        <Button
                    title='Добавить задачу'
                    type='submit'
                    isDisabled={false}
                />
        </ButtonContainer>
      </TitleButtonContainer>
    </Wrapper>
  )
}



export default Header
