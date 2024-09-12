import { Wrapper, SiteTitle, ButtonContainer, StyledButton, SvgImage } from './Header.styles'
import React from 'react'

const Header = () => {
  return (
  <Wrapper>
      <SiteTitle>Platform Launch</SiteTitle>
      <ButtonContainer>
        <StyledButton>
          Добавить задачу
          <SvgImage src="" alt="Icon" />
        </StyledButton>
      </ButtonContainer>
    </Wrapper>
  );
};


export default Header
