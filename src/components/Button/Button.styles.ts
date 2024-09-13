import styled from 'styled-components'
import { colors } from '@vars/colors'

export const ButtonContainer = styled.button<{ disabled?: boolean, width?: string }>`
  padding: 14px;
  background-color: ${colors.mainPurple};
  color: ${colors.white};
  border-radius: 16px;
  cursor: pointer;
  opacity: ${props => (props.disabled ? 0.3 : 1)};
  width: ${props => (props.width ? '245px' : '146px')};

  &:hover {
    opacity: 0.7;
  }
  &:active {
    opacity: 0.5;
  }
`