import DotsIcon from '@assets/icons/dots.svg?react'

import { Wrapper, ButtonContainer, TitleButtonContainer } from './Header.styles'

import { Button } from '../Button/Button'

export const Header = () => {
  return (
    <Wrapper>
      <div style={{ width: '300px' }}>{/* картинка */}</div>
      <TitleButtonContainer>
        <div>Platform Launch</div>
        <ButtonContainer>
          <Button
            title='Добавить задачу'
            type='submit'
            isDisabled={false}
          />
          <DotsIcon />
        </ButtonContainer>
      </TitleButtonContainer>
    </Wrapper>
  )
}
