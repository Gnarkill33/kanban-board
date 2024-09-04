import styled from 'styled-components'
import { colors } from '../../../vars/colors'

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  height: 100%;
`

export const AddColumnButton = styled.button`
  padding: 14px;
  background-color: rgba(99, 95, 199, 0.1);
  color: ${colors.mainPurple};
  border: none;
  border-radius: 16px;
  cursor: pointer;

  &:hover {
    background: rgba(99, 95, 199, 0.25);
  }
`
