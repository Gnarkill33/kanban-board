import styled, { css } from 'styled-components'

import { colors } from '@vars/colors'

export const ButtonContainer = styled.button<{
  disabled?: boolean
  width?: string
  $secondary: boolean
  $destructive: boolean
  $size: 'S' | 'L'
  marginBottom?: string
}>`
  padding: 14px;
  background-color: ${colors.mainPurple};
  color: ${colors.white};
  border-radius: ${props => (props.$size === 'S' ? '20px' : '24px')};
  cursor: pointer;
  opacity: ${props => (props.disabled ? 0.3 : 1)};
  width: ${props => (props.width ? props.width + 'px' : '100%')};
  ${props =>
    props.$destructive &&
    css`
      background-color: ${colors.red};
    `}
  ${props =>
    props.$secondary &&
    css`
      background-color: ${colors.secondaryPurpleLight};
      color: ${colors.mainPurple};
    `}
  margin-bottom: ${props => props.marginBottom}px;

  &:hover {
    opacity: 0.7;
  }
  &:active {
    opacity: 0.5;
  }
`
