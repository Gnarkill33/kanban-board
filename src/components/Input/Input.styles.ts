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

export const InputWrapper = styled.div`
  display: flex;
  gap: 16px;
`

export const InputContainer = styled.input`
  flex: 1;
  padding: 8px 16px;
  font-size: 13px;
  line-height: 23px;
  border-radius: 4px;
  border: 1px solid ${colors.verylightGrey};
`

export const DeleteButton = styled.button`
  align-self: center;
  width: 15px;
  height: 15px;
  color: ${colors.mediumGrey};
  background-color: ${colors.white};
  font-weight: 900;
  border: none;
  cursor: pointer;
`
