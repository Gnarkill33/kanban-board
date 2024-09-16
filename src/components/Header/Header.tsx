import { Wrapper, SiteTitle, ButtonContainer, StyledButton, SvgImage } from './Header.styles'
import React from 'react'

const Header = () => {
  return (
    <Wrapper>
      <div style={{ width: '300px' }}>{/* картинка */}</div>
      <div style={{ justifyContent: 'space-between' }}>
        <SiteTitle>Platform Launch</SiteTitle>
        <ButtonContainer>
          <StyledButton>
            Добавить задачу
            <SvgImage
              src=''
              alt='Icon'
            />
          </StyledButton>
        </ButtonContainer>
      </div>
    </Wrapper>
  )
}

export default Header
