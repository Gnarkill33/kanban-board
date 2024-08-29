import styled from 'styled-components'
import { colors } from '../../vars/colors'

export const ButtonContainer = styled.button`
  padding: 14px 14px;
  background-color: ${colors.mainPurple};
  color: ${colors.white};
  border: none;
  border-radius: 16px;
  cursor: pointer;
  &&:hover {
    opacity: 0.7;
  }
  &&:active {
    opacity: 0.5;
  }
`
