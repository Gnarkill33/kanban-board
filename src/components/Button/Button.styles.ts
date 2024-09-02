import styled from 'styled-components'
import { colors } from '../../vars/colors'

export const ButtonContainer = styled.button<{ disabled?: boolean }>`
  padding: 14px;
  background-color: ${colors.mainPurple};
  color: ${colors.white};
  border: none;
  border-radius: 16px;
  cursor: pointer;
  opacity: ${props => (props.disabled ? 0.3 : 1)};

  &:hover {
    opacity: 0.7;
  }
  &:active {
    opacity: 0.5;
  }
`
