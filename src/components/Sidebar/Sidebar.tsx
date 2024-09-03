import { SidebarContainer, LogoLink, QuantityBoards, HideSidebarButton } from './Sidebar.styles'
import { Logo } from '../Logo/Logo'
import SidebarItem from '../SidebarItem/SidebarItem';
import ThemeToggler from '../ThemeToggler/ThemeToggler';

const Sidebar = ({ textForLinks }:{ textForLinks:string[] }) => {
  return (
    <SidebarContainer>
      <LogoLink href='/'>
        <Logo marginBottom={'55px'} />
      </LogoLink>
      <QuantityBoards>
        ВСЕ ДОСКИ (<span>3</span>)
      </QuantityBoards>
      <nav>
        <ul>
          {textForLinks.map((item, index) => <SidebarItem key={index} text={item} />)}
        </ul>
      </nav>
      <ThemeToggler />
      <HideSidebarButton />
    </SidebarContainer>
  )
}

export default Sidebar;