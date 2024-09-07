import { SidebarItemContainer, SidebarLink, IconBoard } from './SidebarItem.styles'

const SidebarItem = ({ boardName }:{ boardName: string }) => {
  return (
    <SidebarItemContainer>
      <SidebarLink to='boards/:id'>
        <IconBoard />
        { boardName }
      </SidebarLink>
    </SidebarItemContainer>
  )
}

export default SidebarItem;