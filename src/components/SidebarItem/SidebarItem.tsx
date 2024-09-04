import { SidebarItemContainer, SidebarLink } from './SidebarItem.styled'
import IconSidebar from './IconSidebar'

const SidebarItem = ({ boardName }:{ boardName: string }) => {
  return (
    <SidebarItemContainer>
      <SidebarLink>
        <IconSidebar />
        { boardName }
      </SidebarLink>
    </SidebarItemContainer>
  )
}

export default SidebarItem;