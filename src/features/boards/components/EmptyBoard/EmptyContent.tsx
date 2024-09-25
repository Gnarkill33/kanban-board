import { Button } from '@/components'

import { EmptyBoardContainer, ContentWrapper, Title } from './EmptyContent.styles'
import { EmptyBoards, EmptyContentType } from './EmptyContent.types'

interface IEmptyContentProps {
  type: EmptyContentType
}

const EmptyContent = ({ type }: IEmptyContentProps) => {
  return (
    <EmptyBoardContainer>
      <ContentWrapper>
        <Title>{EmptyBoards[type].boardTitle}</Title>
        <Button
          width={'245'}
          title={EmptyBoards[type].buttonTitle}
          type='button'
          isDisabled={false}
        />
      </ContentWrapper>
    </EmptyBoardContainer>
  )
}

export default EmptyContent
