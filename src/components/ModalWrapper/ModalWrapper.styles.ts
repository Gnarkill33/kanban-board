import styled from 'styled-components'
import { colors } from '../../vars/colors'

export const Overlay = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  position: fixed;
  top: 0;
  right: 0;
  width: 100%;
  height: 100%;
  background-color: ${colors.lightGrey};
`
export const ModalContainer = styled.div`
  display: flex;
  flex-direction: column;
  max-width: 480px;
  width: 100%;
  max-height: 429px;
  height: 100%;
  padding: 32px;
  border-radius: 6px;
  background-color: ${colors.white};
`
export const Title = styled.h1`
  color: ${colors.black};
  font-size: 18px;
  font-weight: 400;
  line-height: 23px;
  letter-spacing: 0px;
  text-align: left;
`
