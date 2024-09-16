import styled from 'styled-components'
import { colors } from '../../../vars/colors'

export const TaskWrapper = styled.div`
  position: absolute;
  width: 280px;
  height: fit-content;
  left: 40%;
  right: 30%;
  top: 20%;
  bottom: 0%;
  border-radius: 8px;
  box-shadow: 0px 4px 16px 0px rgba(54, 78, 126, 0.1);
  background: ${colors.white};
`

export const Title = styled.div`
  color: ${colors.black};
  font-size: 15px;
  font-weight: 400;
  line-height: 19px;
  letter-spacing: 0px;
  text-align: left;
  margin-top: 23px;
  margin-right: 16px;
  margin-bottom: 8px;
  margin-left: 16px;
`

export const TotalSubtasks = styled.div`
  color: ${colors.mediumGrey};
  font-size: 12px;
  font-weight: 400;
  line-height: 15px;
  letter-spacing: 0px;
  text-align: left;
  margin-top: 8px;
  margin-right: 16px;
  margin-bottom: 23px;
  margin-left: 16px;
`
