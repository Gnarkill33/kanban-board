import { useAppSelector } from '@/app/hooks'

import { Container } from './BoardContainer.styles'

export const BoardContainer = ({
  isCenterPosition,
  children,
}: {
  children: React.ReactNode
  isCenterPosition?: boolean
}) => {
  const { app } = useAppSelector(state => state.app)
  return (
    <Container
      $isCenterPosition={isCenterPosition}
      $isSidebarOpened={app.isVisibleSidebar}
    >
      {children}
    </Container>
  )
}
