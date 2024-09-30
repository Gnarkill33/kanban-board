import { Logo } from '@components'
import { useGetBoardsQuery } from '@features/boards/api/boardsApiSlice'

import {
  SidebarContainer,
  LogoLink,
  QuantityBoards,
  HideSidebarButton,
  NewBoardButton,
  IconBoard,
} from './Sidebar.styles'

import SidebarItem from '../SidebarItem/SidebarItem'
import ThemeToggler from '../ThemeToggler/ThemeToggler'

interface ISidebarProps {
  toggleVisibleSidebar: () => void
}

export const Sidebar = ({ toggleVisibleSidebar }: ISidebarProps) => {
  const { data, isLoading, isSuccess } = useGetBoardsQuery()

  if (isLoading) {
    return (
      <div>
        <h1>Loading...</h1>
      </div>
    )
  }

  if (isSuccess) {
    return (
      <SidebarContainer>
        <LogoLink to='/'>
          <Logo />
        </LogoLink>
        <QuantityBoards>ВСЕ ДОСКИ ({data.length})</QuantityBoards>
        <nav>
          <ul>
            {data.map(board => (
              <SidebarItem
                key={board.id}
                title={board.title}
                id={board.id}
              />
            ))}
          </ul>
        </nav>
        <NewBoardButton>
          <IconBoard />
          Создать новую доску
        </NewBoardButton>
        <ThemeToggler
          marginTop='auto'
          marginRight='auto'
          marginBottom='22px'
          marginLeft='auto'
        />
        <HideSidebarButton onClick={toggleVisibleSidebar} />
      </SidebarContainer>
    )
  }

  return null
}
