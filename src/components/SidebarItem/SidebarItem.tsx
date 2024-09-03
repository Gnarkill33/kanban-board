import { SidebarItemContainer, SidebarLink } from './SidebarItem.styled'
import IconSidebar from './IconSidebar'

const SidebarItem = ({ text }:{ text: string }) => {
  return (
    <SidebarItemContainer>
      <SidebarLink>
        <IconSidebar />
        { text }
      </SidebarLink>
    </SidebarItemContainer>
  )
}

export default SidebarItem;