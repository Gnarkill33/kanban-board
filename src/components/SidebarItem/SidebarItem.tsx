import { SidebarItemContainer, SidebarLink } from './SidebarItem.styles'
import IconSidebar from './IconSidebar'

const SidebarItem = ({ boardName }:{ boardName: string }) => {
  return (
    <SidebarItemContainer>
      <SidebarLink to='boards/:id'>
        <IconSidebar />
        { boardName }
      </SidebarLink>
    </SidebarItemContainer>
  )
}

export default SidebarItem;