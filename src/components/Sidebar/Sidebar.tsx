import { Board } from '../../models'
import { SidebarContainer, LogoLink, QuantityBoards, HideSidebarButton } from './Sidebar.styles'
import { Logo } from '../Logo/Logo'
import SidebarItem from '../SidebarItem/SidebarItem'
import ThemeToggler from '../ThemeToggler/ThemeToggler'

const Sidebar = ({ boards }: { boards: Board[] }) => {
  return (
    <SidebarContainer>
      <LogoLink to='/'>
        <Logo />
      </LogoLink>
      <QuantityBoards>ВСЕ ДОСКИ (3)</QuantityBoards>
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
