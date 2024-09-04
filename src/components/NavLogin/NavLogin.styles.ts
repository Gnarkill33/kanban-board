import styled from 'styled-components'
import { colors } from '../../vars/colors'
import { Link } from 'react-router-dom'

export const ContainerLinks = styled.div`
  display: flex;
  gap: 12px;
`

export const NavLink = styled(Link)<{ location: boolean }>`
  color: ${({ location }) => (location ? colors.black : colors.mediumGrey)};
  text-decoration: none;
  font-size: 18px;
`
