import styled from 'styled-components'
import { colors } from '../../vars/colors'

export const LabelContainer = styled.label`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 10px;
  font-size: 12px;
  color: ${colors.mediumGrey};
`

export const InputContainer = styled.input`
  padding: 8px 16px;
  font-size: 13px;
  line-height: 23px;
  border-radius: 4px;
  border: 1px solid rgb(173, 171, 169);
`
