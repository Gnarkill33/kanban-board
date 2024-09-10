import { Board } from '@/mock/mockForSidebar'
import {
  SidebarContainer,
  LogoLink,
  QuantityBoards,
  HideSidebarButton,
  NewBoardButton,
  IconBoard,
} from './Sidebar.styles'
import { Logo } from '@components'
import SidebarItem from '@/components/SidebarItem/SidebarItem'
import ThemeToggler from '@/components/ThemeToggler/ThemeToggler'

const Sidebar = ({ boards }: { boards: Board[] }) => {
  return (
    <SidebarContainer>
      <LogoLink to='/'>
        <Logo />
      </LogoLink>
      <QuantityBoards>ВСЕ ДОСКИ ({boards.length})</QuantityBoards>
      <nav>
        <ul>
          {boards.map(board => (
            <SidebarItem
              key={board.id}
              boardName={board.nameBoard}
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
      <HideSidebarButton />
    </SidebarContainer>
  )
}

export default Sidebar
