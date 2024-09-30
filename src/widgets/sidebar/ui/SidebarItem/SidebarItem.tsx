import { SidebarItemContainer, SidebarLink, IconBoard } from './SidebarItem.styles'

const SidebarItem = ({ title, id }: { title: string; id: string }) => {
  return (
    <SidebarItemContainer>
      <SidebarLink to={`boards/${id}`}>
        <IconBoard />
        {title}
      </SidebarLink>
    </SidebarItemContainer>
  )
}

export default SidebarItem
