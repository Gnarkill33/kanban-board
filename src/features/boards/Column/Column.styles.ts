import styled from 'styled-components'

import { colors } from '@vars/colors'

export const ColumnWrapper = styled.div`
  padding: 23px 16px;
  width: 300px;
  display: flex;
  flex-direction: column;
  gap: 25px;
  height: 100%;
`
export const ColumnTitle = styled.div`
  color: ${colors.silverGrey};
`
export const Dot = styled.div`
  width: 15px;
  height: 15px;
  background-color: ${colors.moderatelyTurquoise};
  border-radius: 50%;
`
export const TitleWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`
