import styled from 'styled-components'
import { colors } from '../../vars/colors'

export const Container = styled.div`
  height: 100vh;
  display: flex;
  justify-content: center;
  background-color: ${colors.lightGrey};
`

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  padding-top: 115px;
  width: 416px;
  gap: 10px;
`
export const Image = styled.img`
  margin-bottom: 80px;
  align-self: center;
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  && button {
    margin-top: 26px;
  }
`
