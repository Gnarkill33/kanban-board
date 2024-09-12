import styled from 'styled-components'
import { colors } from '@vars/colors'

export const StartNewBoardContainer = styled.section`
  background-color: ${colors.lightGrey};
  width: 100%;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const ContentWrapper = styled.div`
  display: flex;
  gap: 33px;
  flex-direction: column;
  align-items: center;
  button {
    width: 164px;
  }
`

export const Title = styled.h1`
  color: ${colors.mediumGrey};
  font-weight: 400;
  font-size: 18px;
`