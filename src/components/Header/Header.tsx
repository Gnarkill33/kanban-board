import DotsIcon from '@assets/icons/dots.svg?react'
import { EditBoardModal } from '@/features/boards/components/EditBoardModal/EditBoardModal'
import { IBoardsApiResponse } from '@/features/boards/model/boardsApiSlice.types'

import { Wrapper, ButtonContainer, TitleButtonContainer } from './Header.styles'

import { Button } from '../Button/Button'

interface IHeaderProps {
  boardData: IBoardsApiResponse
}

export const Header = ({ boardData }: IHeaderProps) => {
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
      {/* <EditBoardModal boardData={boardData} /> */}
    </Wrapper>
  )
}
