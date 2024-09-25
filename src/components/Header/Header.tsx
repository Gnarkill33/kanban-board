import { Button } from '../Button/Button'
import { Wrapper, ButtonContainer, TitleButtonContainer } from './Header.styles'
import DotsIcon from '@assets/icons/dots.svg?react'

const Header = () => {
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

export default Header
