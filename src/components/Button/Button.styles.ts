import styled from 'styled-components'

import { colors } from '@vars/colors'

export const ButtonContainer = styled.button<{
  disabled?: boolean
  width?: string
  $secondary: boolean
  marginBottom?: string 
}>`
  padding: 14px;
  background-color: ${props => (props.$secondary ? colors.secondaryPurpleLight : colors.mainPurple)};
  color: ${props => (props.$secondary ? colors.mainPurple : colors.white)};
  border-radius: 16px;
  cursor: pointer;
  opacity: ${props => (props.disabled ? 0.3 : 1)};
  width: ${props => props.width}px;
  margin-bottom: ${props => props.marginBottom}px;

  &:hover {
    opacity: 0.7;
  }
  &:active {
    opacity: 0.5;
  }
`
