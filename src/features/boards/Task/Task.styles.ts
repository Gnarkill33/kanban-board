import styled from 'styled-components'
import { colors } from '@vars/colors'

export const TaskWrapper = styled.div`
  position: absolute;
  padding: 23px 23px 23px 23px;
  width: 280px;
  height: fit-content;
  border-radius: 8px;
  box-shadow: 0px 4px 16px 0px rgba(54, 78, 126, 0.1);
  display: flex;
  flex-direction: column;
  gap: 8px;
`

export const Title = styled.div`
  font-size: 15px;
  line-height: 19px;
`

export const TotalSubtasks = styled.div`
  color: ${colors.mediumGrey};
  font-size: 12px;
  font-weight: 400;
  line-height: 15px;
`
