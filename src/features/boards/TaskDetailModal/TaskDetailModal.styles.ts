import styled from 'styled-components'

import { colors } from '@vars/colors'

export const TaskDetailWrapper = styled.div`
  padding: 32px;
  width: 480px;
  height: fit-content;
  border-radius: 6px;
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
  line-height: 15px;
`
