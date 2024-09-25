import styled from 'styled-components'

import { colors } from '@vars/colors'

export const TaskDetailWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`

export const Sub = styled.div`
  color: ${colors.mediumGrey};
  font-size: 12px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`
export const Description = styled.div`
  color: ${colors.mediumGrey};
  font-size: 13px;
  line-height: 23px;
  gap: 16px 8px;
`
export const Subtasks = styled.div`
  display: flex;
  flex-direction: column;
  font-size: 12px;
  line-height: 15px;
  gap: 8px;
`
export const StatusSubtasks = styled.div`
  color: ${colors.mediumGrey};
  display: flex;
  flex-direction: column;
  font-size: 12px;
  line-height: 15px;
  gap: 8px;
`
